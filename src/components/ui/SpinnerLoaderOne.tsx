import styles from '@/sass/components/common/loader.module.scss';

const SpinnerLoaderOne = () => {
    return (
        <div className={styles.loaderContainer}>
            <span className={styles.loader}></span>
        </div>
    );
};

export default SpinnerLoaderOne;
