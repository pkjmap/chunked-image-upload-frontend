"use client"

import Image from "next/image";
import styles from "./page.module.css";
import ImageDropzone from '../components/ImageDropzone';
export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <ImageDropzone/>
      </main>
      
    </div>
  );
}
