'use client';

import { ReactNode } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import styles from '@/Styles/Carousel.module.css';

interface Props {
  children: ReactNode[];
  showTime: number;
}

export default function CarouselComponent(props: Props) {
  return (
    <Carousel>
      {props.children.map((child, index) => {
        return (
          <Carousel.Item>
            <div key={index} className={styles.carouselItem}>
              {child}
            </div>
          </Carousel.Item>
        );
      })}
    </Carousel>
  );
}
