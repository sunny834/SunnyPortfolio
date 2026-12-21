import { motion } from "framer-motion";

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-background text-foreground border border-[rgba(254,254,91,0.3)] p-6 rounded-lg shadow-lg max-w-lg w-full relative max-h-[85vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-2 right-3 text-muted hover:text-accent"
        >
          ✖
        </button>

        <h2 className="text-xl font-semibold text-accent pr-6">{project.name}</h2>
        <p className="text-muted text-sm mt-1">
          {project.description}
          {project.tag ? ` · ${project.tag}` : ""}
        </p>

        {project.details && (
          <ul className="list-disc pl-5 mt-4 space-y-1.5 text-sm font-light">
            {project.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}

        {project.tech && (
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 rounded-full border border-[rgba(254,254,91,0.4)] text-accent"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {project.media &&
          (project.mediaType === "video" ? (
            <video controls className="w-full mt-4 rounded">
              <source src={project.media} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <img src={project.media} alt={project.name} className="w-full mt-4 rounded" />
          ))}

        {project.demoLink && (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-accent hover:underline"
          >
            {project.linkLabel || "Visit Project"} ↗
          </a>
        )}
        {(!project.demoLink || project.privateCode) && (
          <p className="mt-4 text-xs text-muted">
            Company project: code is private. Happy to walk through the design in an interview.
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default ProjectModal;
