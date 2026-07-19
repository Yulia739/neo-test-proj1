import { Rating } from '@/shared/components';
import type { Review } from '@/shared/types';
import React from 'react';
import styles from './Reviews.module.css';

interface ReviewsProps {
  reviews: Review[];
}

export const Reviews: React.FC<ReviewsProps> = ({ reviews }) => {
  if (reviews.length === 0) {
    return (
      <div className={styles.container}>
        <p className={styles.empty}>No reviews yet</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {reviews.map((review, index) => (
        <div key={index} className={styles.review}>
          <div className={styles.reviewer}>
            <div className={styles.avatar}>
              {review.reviewer_name.charAt(0).toUpperCase()}
            </div>
            <div className={styles.reviewerInfo}>
              <div className={styles.reviewerName}>{review.reviewer_name}</div>
              <Rating rating={review.reviewer_rating} size="sm" />
            </div>
          </div>

          {review.comment && (
            <div className={styles.comment}>{review.comment}</div>
          )}
        </div>
      ))}
    </div>
  );
};
