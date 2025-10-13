import React, { useEffect, useState } from "react";
import downloadImg from "../../assets/icon-downloads.png";
import ratingImg from "../../assets/icon-ratings.png";
import { formatDownloads } from "../../Utility/formatDownloads";
import { toast } from "react-toastify";

const Installation = () => {
  const [installedData, setInstalledData] = useState([]);
  const [sortOrder, setSortOrder] = useState([]);

  useEffect(() => {
    const savedInstalledData = JSON.parse(localStorage.getItem("installedApps"));
    if (savedInstalledData) return setInstalledData(savedInstalledData);
  }, []);

  const sortedApp = (() => {
    if (sortOrder === "size-asc") {
      return [...installedData].sort((a, b) => a.size - b.size);
    } else if (sortOrder === "size-desc") {
      return [...installedData].sort((a, b) => b.size - a.size);
    } else {
      return installedData;
    }
  })();

  const handlRemove = (id, title) => {
    let updatedData = installedData.filter((a) => a.id !== id);
    toast(`Uninstalled ${title} successfully!`);
    setInstalledData(updatedData);

    localStorage.setItem("inStalledApps", JSON.stringify(updatedData));
  };

  return (
    <div>
      <div className="mt-10 text-center">
        <h1 className="text-3xl font-bold inter">Your Installed Apps</h1>
        <p className="text-gray-500 mt-2">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex justify-between items-center p-6">
        <p className="font-bold text-xl">
          ({installedData.length}) Apps Installed
        </p>
        <div>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="select"
          >
            <option value="none">Sort by Size</option>
            <option value="size-asc">Low-&gt; High</option>
            <option value="size-desc">High-&gt; Low</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 md:px-8 px-2">
        {sortedApp.map((s) => (
          <div className="flex items-center justify-between md:p-6 p-2 just bg-base-100 shadow-sm rounded-lg">
            <div className="flex items-center gap-5">
              <img src={s.image} className="h-20" alt="installed apps" />
              <div>
                <h1 className="font-medium text-lg">{s.title}</h1>
                <div className="flex justify-between space-x-4 mt-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={downloadImg}
                      alt="total downloads"
                      className="h-5"
                    />{" "}
                    <p>{formatDownloads(s.downloads)}</p>{" "}
                  </div>
                  <div className="flex items-center gap-2">
                    <img src={ratingImg} alt="ratings" className="h-5" />{" "}
                    <p>{s.ratingAvg}</p>{" "}
                  </div>
                  <p className="font-medium">{s.size}MB</p>
                </div>
              </div>
            </div>
            <div>
              <button
                className="btn btn-primary"
                onClick={() => handlRemove(s.id, s.title)}
              >
                Uninstall
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installation;
