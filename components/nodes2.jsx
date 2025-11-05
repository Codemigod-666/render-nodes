import React from "react";

const NetworkGraph2 = ({ data }) => {
  const width = 700;
  const height = 500;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 180; // how far nodes are from center

  // Compute positions for nodes in a circle
  const nodesWithPos = data.nodes.map((node, index) => {
    const angle = (index / data.nodes.length) * 2 * Math.PI;
    return {
      ...node,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  });

  const getNodeById = id => nodesWithPos.find(n => n.id === id);

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-1">{data.metadata.networkName}</h2>
      <p className="text-gray-600 mb-3">{data.metadata.description}</p>

      <svg width={width} height={height} style={{ background: "#000000", borderRadius: 10 }}>
        {/* Draw connections (relations) */}
        {data.relations.map((rel, i) => {
          const source = getNodeById(rel.source);
          const target = getNodeById(rel.target);
          const style = data.styles.relation[rel.relationType] || { color: "#555" };

          // Compute midpoint for relation label
          const midX = (source.x + target.x) / 2;
          const midY = (source.y + target.y) / 2;

          return (
            <g key={i}>
              <line
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                stroke={style.color}
                strokeWidth="2"
                markerEnd="url(#arrow)"
              />
              <text
                x={midX}
                y={midY - 6}
                fontSize="10"
                textAnchor="middle"
                fill={style.color}
              >
                {rel.label}
              </text>
            </g>
          );
        })}

        {/* Arrow marker for directed edges */}
        <defs>
          <marker
            id="arrow"
            markerWidth="10"
            markerHeight="10"
            refX="10"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L0,6 L9,3 z" fill="#555" />
          </marker>
        </defs>

        {/* Draw nodes */}
        {nodesWithPos.map((node, i) => {
          const style = data.styles.node[node.type] || { color: "#999" };
          return (
            <g key={i}>
              <circle cx={node.x} cy={node.y} r="25" fill={style.color} stroke="#333" />
              <text
                x={node.x}
                y={node.y + 5}
                fontSize="12"
                textAnchor="middle"
                fill="#fff"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default NetworkGraph2;
