import { motion } from "framer-motion";

const item = {
  hidden: { opacity: 0, y: 100 },
  show: { opacity: 1, y: 0 },
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" });

const ProjectLayout = ({ name, description, date, tag, onClick }) => {
  return (
    <motion.div
      variants={item}
      onClick={onClick}
      className="cursor-pointer text-sm md:text-base flex items-center justify-between w-full relative rounded-lg overflow-hidden p-4 md:p-6 custom-bg hover:bg-gray-800 transition"
    >
      <div className="flex items-center justify-center space-x-2">
        <h2 className="text-foreground">{name}</h2>
        <p className="text-muted hidden sm:inline-block">{description}</p>
      </div>
      <div className="self-end flex-1 mx-2 mb-1 bg-transparent border-b border-dashed border-muted" />
      <p className="text-muted sm:text-foreground whitespace-nowrap">
        {tag || (date ? formatDate(date) : "")}
      </p>
    </motion.div>
  );
};

export default ProjectLayout;