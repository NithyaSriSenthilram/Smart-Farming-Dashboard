import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CropsSection({ farms }) {
  const [availableFarms, setAvailableFarms] = useState(farms || []);
  const [blocks, setBlocks] = useState([]);
  const [crops, setCrops] = useState([]);

  const [formData, setFormData] = useState({
    cropName: "",
    plantingDate: "",
    harvestDate: "",
    expectedYield: "",
    farm: "",
    fieldBlock: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    setAvailableFarms(farms || []);
  }, [farms]);

  useEffect(() => {
    axios.get("http://localhost:5001/api/farms", {
      headers: { "x-auth-token": token }
    })
      .then((res) => setAvailableFarms(res.data))
      .catch(console.error);
  }, [token]);

  const loadCrops = () => {
    axios.get("http://localhost:5001/api/crops", {
      headers: { "x-auth-token": token }
    })
      .then(res => setCrops(res.data))
      .catch(console.error);
  };

  useEffect(loadCrops, [token]);

  useEffect(() => {
    if (formData.farm) {
      setBlocks([]);
      setFormData((current) => ({ ...current, fieldBlock: "" }));
      axios.get(`http://localhost:5001/api/fieldblocks?farm=${formData.farm}`, {
        headers: { "x-auth-token": token }
      })
        .then((res) => setBlocks(res.data))
        .catch(console.error);
    } else {
      setBlocks([]);
    }
  }, [formData.farm, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5001/api/crops",
      formData,
      { headers: { "x-auth-token": token } }
    );

    setFormData({
      cropName: "",
      plantingDate: "",
      harvestDate: "",
      expectedYield: "",
      farm: "",
      fieldBlock: ""
    });

    loadCrops();
  };

  return (
    <div style={{ padding: "40px" }}>

      <h2 style={{ fontWeight: 700, marginBottom: "10px" }}>Crops Management</h2>
      <p style={{ opacity: .7, marginBottom: "25px" }}>
        Manage your crops & harvest
      </p>

      <div
        style={{
          background: "white",
          borderRadius: "18px",
          padding: "30px",
          boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
          marginBottom: "50px",
        }}
      >
        <h3 style={{ marginBottom: "25px" }}>Add New Crop</h3>

        <form onSubmit={handleSubmit}>

          <div style={{ marginBottom: "20px" }}>
            <label>Crop Name *</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter crop name"
              value={formData.cropName}
              onChange={(e) => setFormData({ ...formData, cropName: e.target.value })}
              required
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Farm *</label>
            <select
              className="form-control"
              value={formData.farm}
              onChange={(e) => setFormData({ ...formData, farm: e.target.value })}
              required
            >
              <option value="">Select a farm</option>
              {availableFarms.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.farmName}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Field Block *</label>
            <select
              className="form-control"
              value={formData.fieldBlock}
              onChange={(e) => setFormData({ ...formData, fieldBlock: e.target.value })}
              required
            >
              <option value="">Select Block</option>
              {blocks?.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.blockName}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Planting Date</label>
            <input
              type="date"
              className="form-control"
              value={formData.plantingDate}
              onChange={(e) => setFormData({ ...formData, plantingDate: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Expected Harvest Date</label>
            <input
              type="date"
              className="form-control"
              value={formData.harvestDate}
              onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: "30px" }}>
            <label>Expected Yield (kg)</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter expected yield"
              value={formData.expectedYield}
              onChange={(e) => setFormData({ ...formData, expectedYield: e.target.value })}
            />
          </div>

          <button
            type="submit"
            style={{
              background: "#007bff",
              border: "none",
              padding: "12px 35px",
              borderRadius: "7px",
              color: "white",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Add Crop
          </button>
        </form>
      </div>


      <h3>Current Crops ({crops?.length})</h3>

      {crops?.map((c) => (
        <div
          key={c._id}
          style={{
            background: "#ffffffcc",
            padding: "18px 22px",
            borderRadius: "14px",
            marginBottom: "15px",
            boxShadow: "0 3px 10px rgba(0,0,0,.05)"
          }}
        >
          <h4>🌱 {c.cropName}</h4>
          <p><strong>Farm:</strong> {c?.farm?.farmName}</p>
          <p><strong>Field Block:</strong> {c?.fieldBlock?.blockName}</p>
        </div>
      ))}
    </div>
  );
}
