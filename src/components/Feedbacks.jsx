import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { certificates } from "../constants";

const FeedbackCard = ({
  index,
  name,
  issuer,
  date,
  image,
  link,
}) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.5, 0.75)}
    className='bg-black-200 p-10 rounded-3xl xs:w-[320px] w-full flex flex-col justify-between'
  >
    <div className='mt-1'>
      <p className='text-white tracking-wider text-[20px] font-bold'>{name}</p>

      <div className='mt-7 flex justify-between items-center gap-1'>
        <div className='flex-1 flex flex-col'>
          <p className='text-white font-medium text-[16px]'>
            <span className='blue-text-gradient'>@</span> {issuer}
          </p>
          <p className='mt-1 text-secondary text-[12px]'>
            {date}
          </p>
        </div>

        {image && (
          <img
            src={image}
            alt={`certificate_by-${issuer}`}
            className='w-10 h-10 object-contain'
          />
        )}
      </div>
    </div>
    {link && (
      <div className='mt-6'>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className='bg-tertiary py-2 px-4 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary text-[14px]'
        >
          View Certificate
        </a>
      </div>
    )}
  </motion.div>
);

const Feedbacks = () => {
  return (
    <div className={`mt-12 bg-black-100 rounded-[20px]`}>
      <div
        className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[300px]`}
      >
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>My achievements</p>
          <h2 className={styles.sectionHeadText}>Certificates.</h2>
        </motion.div>
      </div>
      <div className={`-mt-20 pb-14 ${styles.paddingX} flex flex-wrap gap-7`}>
        {certificates.map((cert, index) => (
          <FeedbackCard key={cert.name} index={index} {...cert} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "certificates");
