import { clearCamper } from '@/features/camper/camper.slice';
import { fetchCamperById } from '@/features/camper/camper.thunks';
import {
  BookingForm,
  CamperDetailsTable,
  CamperGallery,
  Reviews,
} from '@/features/camper/components';
import { Loader, Rating } from '@/shared/components';
import { useAppDispatch, useAppSelector } from '@/shared/hooks/redux';
import { calcAverageRating, formatPrice } from '@/shared/lib';
import type { BookingPayload } from '@/shared/types';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from './CamperPage.module.css';

export const CamperPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    current: camper,
    status,
    error,
  } = useAppSelector((state) => state.camper);

  useEffect(() => {
    if (id) {
      dispatch(fetchCamperById(id));
    }

    return () => {
      dispatch(clearCamper());
    };
  }, [dispatch, id]);

  const handleBookingSubmit = (data: BookingPayload) => {
    console.log('Booking submitted:', data);
    // In a real app, this would send the booking to the backend
  };

  if (status === 'loading') {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.loading}>
            <Loader size="lg" />
          </div>
        </div>
      </div>
    );
  }

  if (status === 'failed' || !camper) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.error}>
            <h2>Camper not found</h2>
            <p>{error || 'The camper you are looking for does not exist.'}</p>
            <button
              onClick={() => navigate('/catalog')}
              className={styles.backButton}
            >
              Back to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  const averageRating = calcAverageRating(camper.reviews);

  return (
    <div className={styles.page}>
      <div className="container stack stack--24">
        {/* Top section: gallery + info */}
        <div className={styles.topGrid}>
          <CamperGallery images={camper.gallery} name={camper.name} />

          <div className={styles.infoColumn}>
            <section className={styles.infoCard}>
              <h1 className={styles.title}>{camper.name}</h1>
              <div className={styles.metaRow}>
                <Rating
                  rating={averageRating}
                  showNumber
                  showCount
                  reviewCount={camper.reviews.length}
                  size="md"
                />
                <span className={styles.location}>📍 {camper.location}</span>
              </div>
              <div className={styles.price}>{formatPrice(camper.price)}</div>
              {camper.description && (
                <p className={styles.description}>{camper.description}</p>
              )}
            </section>

            <CamperDetailsTable camper={camper} />
          </div>
        </div>

        {/* Bottom section: reviews + booking form */}
        <h2 className={styles.sectionTitle}>Reviews</h2>
        <div className={styles.bottomGrid}>
          <Reviews reviews={camper.reviews} />
          <aside className={styles.sidebar}>
            <BookingForm
              camperName={camper.name}
              onSubmit={handleBookingSubmit}
            />
          </aside>
        </div>
      </div>
    </div>
  );
};
