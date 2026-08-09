export default function SearchBar({
  search,
  setSearch,
  region,
  setRegion
}) {

  return (

    <div className="search-panel">

      <div className="row g-3">

        <div className="col-lg-7">

          <div className="input-group input-group-lg">

            <span className="input-group-text bg-white">
              🔎
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search country..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>


        <div className="col-lg-5">

          <select
            className="form-select form-select-lg"
            value={region}
            onChange={(e) =>
              setRegion(e.target.value)
            }
          >

            <option value="All">
              🌎 All Regions
            </option>

            <option value="Africa">
              🌍 Africa
            </option>

            <option value="Americas">
              🌎 Americas
            </option>

            <option value="Asia">
              🌏 Asia
            </option>

            <option value="Europe">
              🌍 Europe
            </option>

            <option value="Oceania">
              🌊 Oceania
            </option>

          </select>

        </div>

      </div>

    </div>

  );

}