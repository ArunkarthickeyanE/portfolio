export function DiamondPickaxeIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Diamond head */}
      <rect x="4" y="1" width="6" height="2" fill="#22D3EE" />
      <rect x="3" y="2" width="2" height="2" fill="#06B6D4" />
      <rect x="10" y="2" width="3" height="2" fill="#06B6D4" />
      <rect x="12" y="4" width="2" height="3" fill="#0891B2" />
      <rect x="11" y="3" width="2" height="2" fill="#67E8F9" />
      {/* Wooden handle */}
      <rect x="9" y="5" width="2" height="2" fill="#92400E" />
      <rect x="7" y="7" width="2" height="2" fill="#B45309" />
      <rect x="5" y="9" width="2" height="2" fill="#92400E" />
      <rect x="3" y="11" width="2" height="2" fill="#B45309" />
      <rect x="2" y="12" width="2" height="2" fill="#78350F" />
    </svg>
  );
}

export function DiamondSwordIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Blade */}
      <rect x="12" y="1" width="3" height="3" fill="#67E8F9" />
      <rect x="10" y="3" width="3" height="3" fill="#22D3EE" />
      <rect x="8" y="5" width="3" height="3" fill="#06B6D4" />
      <rect x="6" y="7" width="3" height="3" fill="#22D3EE" />
      {/* Guard */}
      <rect x="3" y="8" width="2" height="2" fill="#0891B2" />
      <rect x="5" y="9" width="2" height="2" fill="#0E7490" />
      <rect x="6" y="11" width="2" height="2" fill="#0891B2" />
      {/* Hilt */}
      <rect x="3" y="11" width="2" height="2" fill="#92400E" />
      <rect x="1" y="13" width="2" height="2" fill="#06B6D4" />
    </svg>
  );
}

export function CraftingTableIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="1" y="1" width="14" height="14" fill="#B45309" />
      <rect x="2" y="2" width="12" height="4" fill="#D97706" />
      {/* 3x3 crafting grid top */}
      <rect x="3" y="2" width="2" height="1" fill="#78350F" />
      <rect x="7" y="2" width="2" height="1" fill="#78350F" />
      <rect x="11" y="2" width="2" height="1" fill="#78350F" />
      <rect x="3" y="4" width="2" height="1" fill="#78350F" />
      <rect x="7" y="4" width="2" height="1" fill="#78350F" />
      <rect x="11" y="4" width="2" height="1" fill="#78350F" />
      {/* Side planks & tools silhouette */}
      <rect x="2" y="7" width="12" height="7" fill="#92400E" />
      <rect x="4" y="8" width="3" height="4" fill="#78350F" />
      <rect x="9" y="8" width="3" height="4" fill="#78350F" />
      <rect x="5" y="9" width="2" height="2" fill="#94A3B8" />
    </svg>
  );
}

export function EnchantedBookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="2" width="12" height="12" rx="1" fill="#4F46E5" />
      <rect x="3" y="3" width="10" height="10" fill="#6366F1" />
      <rect x="4" y="4" width="8" height="8" fill="#818CF8" />
      <rect x="2" y="11" width="12" height="2" fill="#FDE68A" />
      <rect x="6" y="6" width="4" height="2" fill="#E0E7FF" />
    </svg>
  );
}

export function GrassBlockIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Grass top */}
      <rect x="1" y="1" width="14" height="5" fill="#22C55E" />
      <rect x="2" y="2" width="3" height="2" fill="#4ADE80" />
      <rect x="9" y="2" width="4" height="2" fill="#16A34A" />
      <rect x="3" y="5" width="3" height="2" fill="#22C55E" />
      <rect x="10" y="5" width="2" height="2" fill="#16A34A" />
      {/* Dirt body */}
      <rect x="1" y="6" width="14" height="9" fill="#92400E" />
      <rect x="3" y="8" width="3" height="2" fill="#78350F" />
      <rect x="10" y="9" width="3" height="2" fill="#B45309" />
      <rect x="6" y="11" width="3" height="2" fill="#78350F" />
    </svg>
  );
}
