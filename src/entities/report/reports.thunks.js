import { getUnixTime } from "date-fns";
import { createAuthedThunk } from "../../lib/auth";
import { generateId } from "../../utils/generateReportId";
import { selectReportById, selectReportsByUserId } from "./reports.slice";

export const addReportThunk = createAuthedThunk(
  "reports/add",
  async ({ payload: { evidences, ...payload }, user }, { getState }) => {
    let id = generateId()

    while (true) {
      if (selectReportById(getState(), id)) {
        id = generateId()
        continue
      }

      return {
        ...payload,
        id,
        evidences: [...evidences].map(e => ({ fileName: e.name, type: e.type, size: e.size, url: `https://picsum.photos/seed/${id}/800/450` })),
        authorId: user.id,
        createdAt: getUnixTime(new Date())
      }
    }
  }
)

export const getOwnReports = createAuthedThunk(
  "reports/me",
  ({ user }, { getState }) => selectReportsByUserId(getState(), user.id)
)