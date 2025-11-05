import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

const NetworkGraph = ({ data }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data) return;
    const width = 800;
    const height = 500;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    svg
      .attr("width", width)
      .attr("height", height)
      .style("background", "#f8fafc")
      .style("border-radius", "12px");

    const simulation = d3
      .forceSimulation(data.nodes)
      .force("link", d3.forceLink(data.relations).id(d => d.id).distance(140))
      .force("charge", d3.forceManyBody().strength(-500))
      .force("center", d3.forceCenter(width / 2, height / 2));

    // Draw links (relations)
    const link = svg
      .selectAll(".link")
      .data(data.relations)
      .enter()
      .append("line")
      .attr("stroke", d => data.styles.relation[d.relationType]?.color || "#555")
      .attr("stroke-width", d => data.styles.relation[d.relationType]?.width || 2)
      .attr("stroke-dasharray", d => data.styles.relation[d.relationType]?.dasharray || "2,0")
      .attr("opacity", 0.8);

    // Draw nodes
    const node = svg
      .selectAll(".node")
      .data(data.nodes)
      .enter()
      .append("circle")
      .attr("r", 20)
      .attr("fill", d => data.styles.node[d.type]?.color || "#999")
      .attr("stroke", "#333")
      .attr("stroke-width", 1.5)
      .call(
        d3
          .drag()
          .on("start", dragStarted)
          .on("drag", dragged)
          .on("end", dragEnded)
      );

    // Node labels
    const label = svg
      .selectAll(".label")
      .data(data.nodes)
      .enter()
      .append("text")
      .text(d => d.label)
      .attr("font-size", 12)
      .attr("text-anchor", "middle")
      .attr("dy", -28)
      .attr("pointer-events", "none");

    // Relation labels
    const relLabel = svg
      .selectAll(".relation-label")
      .data(data.relations)
      .enter()
      .append("text")
      .text(d => d.label)
      .attr("font-size", 10)
      .attr("fill", "#333")
      .attr("text-anchor", "middle")
      .attr("pointer-events", "none");

    simulation.on("tick", () => {
      link
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

      node.attr("cx", d => d.x).attr("cy", d => d.y);
      label.attr("x", d => d.x).attr("y", d => d.y - 30);
      relLabel
        .attr("x", d => (d.source.x + d.target.x) / 2)
        .attr("y", d => (d.source.y + d.target.y) / 2);
    });

    function dragStarted(event, d) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event, d) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragEnded(event, d) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }
  }, [data]);

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-3">{data.metadata.networkName}</h2>
      <p className="text-sm text-gray-600 mb-4">{data.metadata.description}</p>
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default NetworkGraph;
