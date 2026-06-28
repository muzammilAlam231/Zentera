import Image from "next/image";

const projects = [
  "tomorrowland",
  "navy-pier",
  "msi-chicago",
  "phone",
  "kikk",
  "kennedy",
  "opera",
];

export default function BackGroundImages() {
  return (
    <div className="images">
      {projects.map(item => (
        <Image
          key={item}
          id={item}
          src={`/${item}.jpeg`}
          alt={item}
          height={2000}
          width={2000}
        />
      ))}
    </div>
  );
}
