import { useState, useMemo } from "react";

const getNestedValue = (obj: any, path: string): any => {
  return path.split(".").reduce((acc, key) => acc?.[key], obj);
};

const useSearch = (data: [], fields: string[]) => {
  const [query, setQuery] = useState<string>("");

  const filteredData = useMemo(() => {
    if (!query) return data;
    return data.filter((item) =>
      fields.some((field) =>
        String(getNestedValue(item, field))
          .toLowerCase()
          .includes(query.toLowerCase())
      )
    );
  }, [data, query, fields]);

  return { query, setQuery, filteredData };
};

export default useSearch;
