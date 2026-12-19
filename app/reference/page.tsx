import { site } from "@/data/resort";

export default function Reference() {
  return (
    <ul className="directory">
      {site.directory.map((item) => (
        <li key={item.name}>
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            {item.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
