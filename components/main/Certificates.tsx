import React from "react";
import CertificateCard from "../sub/CertificateCard";

const certificates = [
  {
    src: "/carrer.png",
    title: "Career Essentials in Cybersecurity",
    description: "Learned key cybersecurity concepts and practices.",
    certificateLink:
      "https://www.linkedin.com/learning/certificates/4113ba979d5d90a9bc1506ef9be1f102971ab56dfdae6bf79bfdc2d005745ef0",
  },
  {
    src: "/problem.png",
    title: "Problem Solving (Intermediate) Certificate",
    description: "Demonstrated problem-solving skills with algorithms.",
    certificateLink: "https://www.hackerrank.com/certificates/3ec64d558dc4",
  },
  {
    src: "/machine.png",
    title: "Machine Learning for All by University of London",
    description: "Explored the fundamentals of machine learning.",
    certificateLink:
      "https://coursera.org/share/4497f79029dd78075b78c48c68e1c1e9",
  },
  {
    src: "/data.jpeg",
    title: "Career Essentials in Data Analysis",
    description:
      "Core skills in data visualization, statistical analysis, and decision making.",
    certificateLink:
      "https://www.linkedin.com/learning/certificates/1b26d984e8c0f001c5fda04e17acee457893c61eb875370d10438dbb1f73ed96",
  },
  {
    src: "/software.png",
    title: "Career Essentials in Software Development",
    description:
      "Fundamental programming and software engineering principles.",
    certificateLink:
      "https://www.linkedin.com/learning/certificates/476742044a48ea1843a74ec2c5db6408fb6b1aed289fbc3e0f712c1dbe3cb886",
  },
];

const Certificates: React.FC = () => {
  return (
    <section
      className="flex flex-col items-center justify-center py-16 md:py-20 px-4 md:px-10 z-[20] w-full max-w-7xl mx-auto"
      id="Certificates"
    >
      <h2 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-12 text-center">
        My Certifications
      </h2>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {certificates.slice(0, 3).map((certificate) => (
          <CertificateCard key={certificate.title} {...certificate} />
        ))}
      </div>
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 items-stretch">
        {certificates.slice(3).map((certificate) => (
          <CertificateCard key={certificate.title} {...certificate} />
        ))}
      </div>
    </section>
  );
};

export default Certificates;
