import axios from "@/utils/axios.js";

export const createContestService = async ({
  contestNum,
  contestTitle,
  contestType,
  contestPassword,
  contestTime,
  goldRadio,
  silverRadio,
  bronzeRadio,
  goldCount,
  silverCount,
  bronzeCount,
  frozenTimesBeforeEnd,
  frozenTimesAfterEnd,
  languageSelected,
  description,
  descriptionHtml,
  selectedProblems,
}) =>
  axios.post("scnuoj-contest/contest/create", {
    contestNum: contestNum,
    title: contestTitle,
    access: contestType,
    password: contestPassword,
    startTimes: contestTime[0].getTime(),
    endTimes: contestTime[1].getTime(),
    goldRadio: goldRadio,
    silverRadio,
    bronzeRadio,
    goldCount: goldCount,
    silverCount: silverCount,
    bronzeCount: bronzeCount,
    frozenMinute: frozenTimesBeforeEnd,
    frozenAfter: frozenTimesAfterEnd,
    language: languageSelected,
    description: description,
    descriptionHtml: descriptionHtml,
    selectedProblemMsgWhenCreateContestList: selectedProblems,
  });

export const getContestListService = async ({
  search,
  type,
  orders,
  pageSize,
  goPage,
}) =>
  axios.post("/scnuoj-contest/contest/list", {
    search: search,
    type: type,
    orders: orders,
    size: pageSize,
    current: goPage,
  });

export const getContestProblemsService = async ({ contestNum }) =>
  axios.post("/scnuoj-contest/regular/contest/problems", {
    contestNum: contestNum,
  });

export const submitService = async ({
  contestNum,
  problemLetterIndex,
  language,
  code,
}) =>
  axios.post("/scnuoj-contest/submit", {
    contestNum: contestNum,
    problemLetterIndex: problemLetterIndex,
    language: language,
    code: code,
    });

export const getLanguageOptionsService = async ({ contestNum }) =>
  axios.get("/scnuoj-contest/regular/contest/options/language", {
    params: {
      contestNum: contestNum,
    },
  });

export const getProblemOptionsService = async ({ contestNum }) =>
  axios.get("/scnuoj-contest/regular/contest/options/problem", {
    params: {
      contestNum: contestNum,
    },
  });

export const getProblemContentService = async ({
  contestNum,
  problemNumInContest,
}) =>
  axios.get("/scnuoj-contest/get/problem/content", {
    params: {
      contestNum: contestNum,
      problemNumInContest: problemNumInContest,
    },
  });

export const getContestBasicInfoService = async ({ contestNum }) =>
  axios.get("/scnuoj-contest/contest/query/basic-contest-info-for-user", {
    params: {
      contestNum: contestNum,
    },
  });

export const getContestProblemCalculateService = async ({
  contestNum,
  problemLetterIndex,
}) =>
  axios.post("/scnuoj-contest/regular/contest/problem/basic-calculation", {
    contestNum: contestNum,
    problemLetterIndex: problemLetterIndex,
  });

export const getContestSubmissionsService = async ({ 
  contestNum,
  problemLetterIndex,
  teamAccount,
  teamName,
  school,
  status,
  currentPage,
  pageSize
}) =>
  axios.get("/scnuoj-contest/regular/contest/submissions", {
    params: {
      contestNum: contestNum,
      problemLetterIndex: problemLetterIndex,
      teamAccount: teamAccount,
      teamName: teamName,
      school: school,
      status: status,
      current: currentPage,
      size: pageSize
    },
  });


export const getContestBoardService = ({ contestNum, practice = false }) =>
  axios.post('/scnuoj-contest/board/show', { contestNum, practice })
