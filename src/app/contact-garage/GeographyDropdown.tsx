import React from "react";
import { Button, Popover, MenuItem } from "@mui/material";
import { usePopupState, bindTrigger, bindPopover } from "material-ui-popup-state/hooks";

interface GeographyDropdownProps {
  geographies: { geo_id: number; geo_name: string }[];
  selectedGeo: number | null;
  setSelectedGeo: (geoId: number | null) => void;
}

const GeographyDropdown: React.FC<GeographyDropdownProps> = ({
  geographies,
  selectedGeo,
  setSelectedGeo,
}) => {
  const popupState = usePopupState({
    popupId: "geographyMenu",
    variant: "popover",
  });

  return (
    <div className="mb-4">
      <button {...bindTrigger(popupState)} className="p-2 border rounded w-full bg-white text-black border-black">
        {selectedGeo
          ? geographies.find((geo) => geo.geo_id === selectedGeo)?.geo_name
          : "เลือกภูมิภาค"}
      </button>
      <Popover
        {...bindPopover(popupState)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}  
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}    
      >
        <div className="w-64">
          <MenuItem onClick={() => setSelectedGeo(null)}>เลือกภูมิภาค</MenuItem>
          {geographies.map((geo) => (
            <MenuItem
              key={geo.geo_id}
              onClick={() => {
                setSelectedGeo(geo.geo_id);
                popupState.close(); // ปิดเมนูหลังจากเลือก
              }}
            >
              {geo.geo_name}
            </MenuItem>
          ))}
        </div>
      </Popover>
    </div>
  );
};

export default GeographyDropdown;
