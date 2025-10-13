import React, { useState } from "react";
import { useLoaderData } from "react-router";
import Apps from "./Apps";
import appnotFound from "../../assets/App-Error.png";

const AllApps = () => {
  const Data = useLoaderData();

  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const searchedApps = term
    ? Data.filter((data) => data.title.toLowerCase().includes(term))
    : Data;

  return (
    <div>
      <div className="mt-10 text-center">
        <h1 className="text-3xl font-bold inter">Our All Applications</h1>
        <p className="text-gray-500 mt-2">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex justify-between items-center p-6">
        <p className="font-bold text-xl">
          {" "}
          ({searchedApps.length}) Apps Found{" "}
        </p>
        <label className="input w-60 focus:outline-0 border-none outline-none ">
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            value={search}
            required
            placeholder="Search"
            className="focus:outline-none"
          />
        </label>
      </div>

      {searchedApps.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 space-y-3">
          {searchedApps.map((data) => (
            <Apps key={data.id} data={data}></Apps>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center w-100 mx-auto ">
          <img src={appnotFound} alt="app not found" className="mx-auto" />
          <h1 className="font-bold text-3xl">Oops, Apps not found!</h1>
        </div>
      )}
    </div>
  );
};

export default AllApps;
