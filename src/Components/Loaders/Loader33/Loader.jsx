import React from 'react'
import styles from './Loader.module.css'

export default function () {
    return (
        <div className={styles['loader']}>
            <div className={styles['circle']}></div>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
        </div>
    )
}
