
import { BatchConfig } from './types';

/**
 * ============================================================================
 *  INSTITUTION CONFIGURATION
 *  Update this section to customize the portal for your college.
 * ============================================================================
 */
export const INSTITUTION_CONFIG = {
  // Display Name appearing in the Header
  name: "IFET Reward Points Site", 
  
  // URL to the college logo (Direct link to image)
logoUrl: "https://drive.google.com/uc?export=view&id=1TcyyunuqWj09gXTHrZpS6-Zkz40k5bqf"
};

/**
 *  ADMIN AUTHENTICATION SHEET
 *  Sheet containing columns: Email Address, Password, Name, Department
 */
export const ADMIN_AUTH_CONFIG = {
  id: "1rMnQAaMMdXn_5GJtISZTQpNrLhxv29M61fbpfvu25UE",
  name: "Admin_Credentials"
};

/**
 *  ELITE STUDENT AUTHENTICATION SHEET
 *  Sheet containing columns: Email Address, Name, Register No, Department, Password
 */
export const ELITE_AUTH_CONFIG = {
  id: "1qSul-NDwYgOALPDWVulLb2p0bn3XJYCcug010aQXxa4",
  name: "AVS_ELITE_STUDENTS_LIST" 
};


/**
 * ============================================================================
 *  ACADEMIC DATA CONFIGURATION
 *  Manage Sheets, Batches, and Subject Definitions here.
 * ============================================================================
 */

export const BATCHES: BatchConfig[] = [
  // --------------------------------------------------------------------------
  // BATCH 1: 2025 - 2028 (1st Year)
  // --------------------------------------------------------------------------
  {
    id: 'batch-2025-2029',
    label: 'Batch 2025 - 2029 (2nd Year)',
    semesters: {
      "1": { 
        label: "Semester 3", 
        internals: ["IP1", "IP2"],
        
        // --- SEMESTER 1 SHEETS ---
        rewardSheets: {
          IP1: { id: "13X3Ox0D1WapVTNQ9hdQg96QHf9eq-TQHytqnxtq5OJY", name: "IFET_2025-2029_All_S3_IP1_RewardSplit" }
          // IP2: { id: "1cJc1Vc2PSAo6hUlGJSX_8R4jUnjzHA", name: "RCS_1styear_IP2_RewardsSplit" }
        },
        
        internalMarksSheets: {
          IP1: {
             "MECH": { id: "1ZJmjgTDyo6sq37bk3JVvgDomA0fmgnwRQ9m-yAxbMcc", name: "MECH" },
             "CSE(CS)": { id: "1N240xwepmpBzUdMj-AiW8x8zMBjmnOf2BlkS_MpqjE8", name: "CSE(CS)" },
             "CIVIL": { id: "1FyFi84YSKHGHHxBE0rEd_LhCJWeNcwXj3VXSd3QK-SI", name: "CIVIL" },
             "AI&DS": { id: "1GoNRUd0b6RiZvbIvOfqo1hoziw10LWk8QoUKqlb6o54", name: "AI&DS" },
             "CSE": { id: "17fPR-k6rhjPWZQd9gfKCjCvhAHzvzVNF4hHIgdiXUg4", name: "CSE" },
             "ECE": { id: "1aGn8jBtWap1-sLjTa7kwk2QLFAxyRUgXquYvt76ADgE", name: "ECE" },
             "EEE": { id: "1vhe4PbcaTGxpyEjIKCGMjcDWxVKZfDbjzRa3Ak9qRv8", name: "EEE" },
             "IT": { id: "1INMsNTJy8Ad9p7-iNavY_AVp4mL_lshQ2fuDZFWPCuE", name: "IT" },
             "AIML": { id: "1E5ACHNjLlxNwn8NA93hz9VZ3fBshg6CD85RXrdghN_E", name: "AIML" }
          }
          // IP2: {
          //   "B.Sc  AIML": { id: "1eHcJZfwa8DaQLH_mxp4", name: "B.Sc  AIML" },
          //   "B.Sc  CS with AI": { id: "1Z1iK7UpChhf4p5oDar2mhStX96s", name: "B.Sc  CS with AI" },
          //   "B.Sc CS": { id: "1w-9Nxy6X1pMTBU8YTOXozsU", name: "B.Sc CS" },
          //   "B.Sc DCFS": { id: "1sUdFzj8_LXMntv6tQgjy94rM", name: "B.Sc DCFS" },
          //   "B.Sc DS": { id: "1usnswuhn5chnx58-XioTEk", name: "B.Sc DS" },
          //   "B.Sc DSA": { id: "1v_ucgOpVWSYV50Z1Kiln_r593pg", name: "B.Sc DSA" },
          //   "B.Sc IT": { id: "1BZ9VS712RmFe9X8HKAzoacym4", name: "B.Sc IT" }
          // }
        },

        // --- SEMESTER 1 SUBJECTS ---
        subjectConfig: {
          defaultMaxMarks: {
            Theory: 16,
            Lab: 20,
            "Lab+Theory": 10
          },
          departments: {
"AI&DS": [
    { code: "23AD3401", type: "Theory" },
    { code: "23AD3402", type: "Theory" },
    { code: "23AD3403", type: "Theory" },
    { code: "23AD3404", type: "Theory" },
    { code: "23CS3301", type: "Theory" },

    { code: "23AD3L01", type: "Lab" },
    { code: "23AD3L02", type: "Lab" },
    { code: "23AD3L03", type: "Lab" },
    { code: "23EN3L01", type: "Lab" },
    { code: "23PL3003", type: "Lab" }
  ],

  "AIML": [
    { code: "23AM3401", type: "Theory" },
    { code: "23AM3402", type: "Theory" },
    { code: "23AM3403", type: "Theory" },
    { code: "23AM3404", type: "Theory" },
    { code: "23CS3301", type: "Theory" },

    { code: "23AM3L01", type: "Lab" },
    { code: "23AM3L02", type: "Lab" },
    { code: "23AM3L03", type: "Lab" },
    { code: "23EN3L01", type: "Lab" }
  ],

  "CSE": [
    { code: "23MA3201", type: "Theory" },
    { code: "23CS3401", type: "Theory" },
    { code: "23CS3402", type: "Theory" },
    { code: "23CS3403", type: "Theory" },
    { code: "23CS3301", type: "Theory" },

    { code: "23CS3L01", type: "Lab" },
    { code: "23CS3L02", type: "Lab" },
    { code: "23CS3L03", type: "Lab" },
    { code: "23EN3L01", type: "Lab" },
    { code: "23PL3003", type: "Lab" }
  ],

  "CSE(CS)": [
    { code: "23MA3201", type: "Theory" },
    { code: "23CY3301", type: "Theory" },
    { code: "23CY3401", type: "Theory" },
    { code: "23CY3402", type: "Theory" },
    { code: "23CY3403", type: "Theory" },

    { code: "23CY3L01", type: "Lab" },
    { code: "23CY3L02", type: "Lab" },
    { code: "23CY3L03", type: "Lab" }
  ],

  "IT": [
    { code: "23MA3201", type: "Theory" },
    { code: "23IT3401", type: "Theory" },
    { code: "23IT3402", type: "Theory" },
    { code: "23IT3403", type: "Theory" },
    { code: "23CS3301", type: "Theory" },

    { code: "23IT3L01", type: "Lab" },
    { code: "23IT3L02", type: "Lab" },
    { code: "23IT3L03", type: "Lab" },
    { code: "23EN3L01", type: "Lab" },
    { code: "23PL3003", type: "Lab" }
  ],

  "EEE": [
    { code: "23EE3401", type: "Theory" },
    { code: "23EE3402", type: "Theory" },
    { code: "23EE3403", type: "Theory" },

    { code: "23EE3404", type: "Theory + Lab" },
    { code: "23EE3405", type: "Theory + Lab" },
    { code: "23EE3406", type: "Theory + Lab" },

    { code: "23EE3L01", type: "Lab" },
    { code: "23EE3L02", type: "Lab" },
    { code: "23PL3003", type: "Lab" }
  ],

  "ECE": [
    { code: "23MA3201", type: "Theory" },
    { code: "23EC3401", type: "Theory" },
    { code: "23EC3402", type: "Theory" },
    { code: "23EC3403", type: "Theory" },
    { code: "23EC3404", type: "Theory" },
    { code: "23IT3304", type: "Theory" },

    { code: "23EC3L01", type: "Lab" },
    { code: "23IT3L04", type: "Lab" }
  ],

  "MECH": [
    { code: "23MA2201", type: "Theory" },
    { code: "23CS2301", type: "Theory" },
    { code: "23ME3401", type: "Theory" },
    { code: "23ME3402", type: "Theory" },
    { code: "23ME3403", type: "Theory" },

    { code: "23ME3L01", type: "Lab" },
    { code: "23CS2L01", type: "Lab" },
    { code: "23EN3L01", type: "Lab" }
  ]
          }
  }
   } 
   }
  },

        // --- END SEMESTER 1 ---
              // ============================================================
      // SEMESTER 2 (NEW — SAMPLE DATA, CHANGE SHEET IDs)
      // ============================================================

  //     "2": {

  //       label: "Semester 2",

  //       internals: ["IP1", "IP2"],

  //       rewardSheets: {

  //         IP1: {
  //           id: "1cByligzZTzKQQgJA1KTkiEHT1ggeFLibdoFJdHXI4Bw",
  //           name: "Semester2_IP1_Rewards"
  //         },

  //         IP2: {
  //           id: "PASTE_SEM2_IP2_REWARD_SHEET_ID",
  //           name: "Semester2_IP2_Rewards"
  //         }

  //       },


  //       internalMarksSheets: {

  //       IP1: {
  //           "B.Sc  AIML": { id: "1fX3C0pqWoJ1NtxpH2TT8kRCrJwOZnQ1IumxifGgnr8Q", name: "B.Sc  AIML" },
  //           "B.Sc  CS with AI": { id: "14a6Wad24n2yGvuuJE1W8qMkvKqzbG9C24dGrnmaJZMI", name: "B.Sc  CS with AI" },
  //           "B.Sc CS": { id: "134Xxcovbetu9Ftp0byVoHlcVUNlz6t6OKpnbKI1ISHw", name: "B.Sc CS" },
  //           "B.Sc DCFS": { id: "1j9EYqC52mTdVymkuSpphqVJJ_Tb1xFVwc2U2oBO_mLY", name: "B.Sc DCFS" },
  //           "B.Sc DS": { id: "1iWG670KusT54z5nj_UoWldhsm9XJGmf4w-rmjPwEfoc", name: "B.Sc DS" },
  //           "B.Sc DSA": { id: "1toZUWr1dfEknSrWIl65FLyV24VnXs5nzXVFQJBHs9VY", name: "B.Sc DSA" },
  //           "B.Sc IT": { id: "1yFS1h8Xd3c0JozHspL81sDdj6iIm0yriqCg0FewlteM", name: "B.Sc IT" }
  //         },


  //         IP2: {

  //           "B.Sc CS": {
  //             id: "PASTE_SEM2_IP2_CS_INTERNAL_SHEET_ID",
  //             name: "B.Sc CS"
  //           },

  //           "B.Sc IT": {
  //             id: "PASTE_SEM2_IP2_IT_INTERNAL_SHEET_ID",
  //             name: "B.Sc IT"
  //           }

  //         }

  //       },


  //       subjectConfig: {

  //         defaultMaxMarks: {
  //           Theory: 15,
  //           Lab: 15,
  //           "Lab + Theory": 15
  //         },

  //         departments: {

  //           "B.Sc CS": [
  //   { code: "25BCS2CA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS2CP", type: "Lab", maxMarks: 15 },
  //   { code: "25BCS2AA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS2EA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS21T", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS22E", type: "Theory", maxMarks: 15 }
  // ],

  // "B.Sc  CS with AI": [
  //   { code: "25BAR2CA", type: "Theory", maxMarks: 15 },
  //   { code: "25BAR2CP", type: "Lab", maxMarks: 15 },
  //   { code: "25BAR2AA", type: "Theory", maxMarks: 15 },
  //   { code: "25BAR2EA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS21T", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS22E", type: "Theory", maxMarks: 15 }
  // ],

  // "B.Sc  AIML": [
  //   { code: "25BAM2CA", type: "Theory", maxMarks: 15 },
  //   { code: "25BAM2CP", type: "Lab", maxMarks: 15 },
  //   { code: "25BAM2AA", type: "Theory", maxMarks: 15 },
  //   { code: "25BAM2EA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS21T", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS22E", type: "Theory", maxMarks: 15 }
  // ],

  // "B.Sc DSA": [
  //   { code: "25BDA2CA", type: "Theory", maxMarks: 15 },
  //   { code: "25BDA2CP", type: "Lab", maxMarks: 15 },
  //   { code: "25BDA2AA", type: "Theory", maxMarks: 15 },
  //   { code: "25BDA2EA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS21T", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS22E", type: "Theory", maxMarks: 15 }
  // ],

  // "B.Sc DS": [
  //   { code: "25BDS2CA", type: "Theory", maxMarks: 15 },
  //   { code: "25BDS2CP", type: "Lab", maxMarks: 15 },
  //   { code: "25BDS2AA", type: "Theory", maxMarks: 15 },
  //   { code: "25BDS2EA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS21T", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS22E", type: "Theory", maxMarks: 15 }
  // ],

  // "B.Sc IT": [
  //   { code: "25BIT2CA", type: "Theory", maxMarks: 15 },
  //   { code: "25BIT2CP", type: "Lab", maxMarks: 15 },
  //   { code: "25BIT2AA", type: "Theory", maxMarks: 15 },
  //   { code: "25BIT2EA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS21T", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS22E", type: "Theory", maxMarks: 15 }
    
  // ],
  // "B.Sc DCFS": [
  //   { code: "25BDC2CA", type: "Theory", maxMarks: 15 },
  //   { code: "25BDC2CP", type: "Lab", maxMarks: 15 },
  //   { code: "25BDC2AA", type: "Theory", maxMarks: 15 },
  //   { code: "25BDC2EA", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS21T", type: "Theory", maxMarks: 15 },
  //   { code: "25BCS22E", type: "Theory", maxMarks: 15 }
  // ]
  //         }

  //       }


  // ============================================================================
  //  INSTRUCTIONS FOR ADDING A NEW BATCH
  //  1. Copy the entire block below (starting from { id: 'batch-2024-2027', ... }).
  //  2. Paste it at the top or bottom of the BATCHES array.
  //  3. Update the 'id' (must be unique) and 'label'.
  //  4. Define the 'semesters' relevant for that batch (e.g., Semester 3, 4).
  //  5. Update the Sheet IDs and Subject Configs for that specific batch.
  // ============================================================================

  // --------------------------------------------------------------------------
  // BATCH 2: 2024 - 2027 (2nd Year) - DUMMY DATA EXAMPLE
  // --------------------------------------------------------------------------
  {
    id: 'batch-2024-2028',
    //label: 'Batch 2024 - 2028 (3rd Year)',
    semesters: {
      "1": { 
        // label: "Semester 4", 
        //internals: ["IP1", "IP2"],
        
        // Reward Sheets for 2nd Year (using dummy IDs from 1st year for demo)
        rewardSheets: {
          //"IP1": { id: "1izJQt4cFV68-9HuPz3nHSAyITwLqakMxswyFwSPjUmI", name: "AVS_2024-2028_All_S5_IP1_RewardSplit" }
          // "IP2": { id: "1cJc1Vc2PSR4jUnjzHA", name: "RCS_1styear_IP2_RewardsSplit" }
        },
        
        // Internal Marks for 2nd Year
        internalMarksSheets: {
          IP1: {
            // "MECH": { id: "16Z7Vipey-3SjTyRnklVy7EF1s4fvxUlk3JvZm5VpQPE", name: "MECH" },
            // "BME": { id: "1usztgxeLA80WvG66c__R9shytxSXSr6IdsyE5e4edaQ", name: "BME" },
            // "CIVIL ENGINEERING": { id: "1WqpUIh5sbbM0S8cvIbYf4aQe-9ic8t3LNT15lIpeOdI", name: "CIVIL ENGINEERING" },
            // "AI&DS": { id: "17ZOzCvPve7FwkfedX9Mc2NIIFirEpWbqB2JEQs2MzFk", name: "AI&DS" },
            // "CSE": { id: "14tAZVlviH1y7CzynjqkDeI1Wex6o80rUPfFnF7rog-k", name: "CSE" },
            // "ECE": { id: "193xlpfKDF7_yDlPcJ_nr6gtWQhWBOb4liTaOmxEr0hI", name: "ECE" },
            // "EEE": { id: "1-8gCkbQN-wmxr1NvWunfEW65JJw7UiJY8Mz9z4RyDCo", name: "EEE" },
            // "IT": { id: "19mEAWIR_6hppQlAcgjgGLgy9vKfmOT0igAor8k_14YY", name: "IT" },
            // "AI&ML": { id: "1MmP_uwNpzLQdcefau2Gi90H6TunIb91QAJfLtv-znzM", name: "AI&ML" }
          }
        },

        // Subjects for 2nd Year, Semester 3
        subjectConfig: {
          defaultMaxMarks: {
            Theory: 20,
            Lab: 20,
            "Lab+Theory": 20
          },
          departments: {
  // "BME": [
  //   { code: "MA3355", type: "Theory", maxMarks: 20 },
  //   { code: "BM3491", type: "Theory", maxMarks: 20 },
  //   { code: "BM3402", type: "Theory", maxMarks: 20 },
  //   { code: "BM3451", type: "Theory", maxMarks: 20 },
  //   { code: "BM3401", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "GE3451", type: "Theory", maxMarks: 20 },
  //   { code: "BM3411", type: "Lab", maxMarks: 20 },
  //   { code: "BM3412", type: "Lab", maxMarks: 20 }
  // ],

  // "ECE": [
  //   { code: "EC3451", type: "Theory", maxMarks: 20 },
  //   { code: "EC3461", type: "Theory", maxMarks: 20 },
  //   { code: "EC3492", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "EC3401", type: "Theory", maxMarks: 20 },
  //   { code: "EC3452", type: "Theory", maxMarks: 20 },
  //   { code: "GE3451", type: "Theory", maxMarks: 20 },
  //   { code: "EC3462", type: "Lab", maxMarks: 20 },
  //   { code: "EC3461", type: "Lab", maxMarks: 20 }
  // ],

  // "CSE": [
  //   { code: "CS3452", type: "Theory", maxMarks: 20 },
  //   { code: "CS3491", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "CS3492", type: "Theory", maxMarks: 20 },
  //   { code: "CS3401", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "CS3451", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "GE3451", type: "Theory", maxMarks: 20 },
  //   { code: "CS3461", type: "Lab", maxMarks: 20 },
  //   { code: "CS3481", type: "Lab", maxMarks: 20 }
  // ],

  // "AI&DS": [
  //   { code: "CS3591", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "AL3452", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "AL3451", type: "Theory", maxMarks: 20 },
  //   { code: "AD3491", type: "Theory", maxMarks: 20 },
  //   { code: "MA3391", type: "Theory", maxMarks: 20 },
  //   { code: "GE3451", type: "Theory", maxMarks: 20 },
  //   { code: "AD3411", type: "Lab", maxMarks: 20 },
  //   { code: "AL3461", type: "Lab", maxMarks: 20 }
  // ],

  // "CIVIL ENGINEERING": [
  //   { code: "CE3401", type: "Theory", maxMarks: 20 },
  //   { code: "CE3402", type: "Theory", maxMarks: 20 },
  //   { code: "CE3403", type: "Theory", maxMarks: 20 },
  //   { code: "CE3404", type: "Theory", maxMarks: 20 },
  //   { code: "CE3405", type: "Theory", maxMarks: 20 },
  //   { code: "GE3451", type: "Theory", maxMarks: 20 },
  //   { code: "CE3411", type: "Lab", maxMarks: 20 },
  //   { code: "CE3412", type: "Lab", maxMarks: 20 },
  //   { code: "CE3413", type: "Lab", maxMarks: 20 }
  // ],

  // "EEE": [
  //   { code: "GE3451", type: "Theory", maxMarks: 20 },
  //   { code: "EE3401", type: "Theory", maxMarks: 20 },
  //   { code: "EE3402", type: "Theory", maxMarks: 20 },
  //   { code: "EE3403", type: "Theory", maxMarks: 20 },
  //   { code: "EE3404", type: "Theory", maxMarks: 20 },
  //   { code: "EE3405", type: "Theory", maxMarks: 20 },
  //   { code: "EE3411", type: "Lab", maxMarks: 20 },
  //   { code: "EE3412", type: "Lab", maxMarks: 20 },
  //   { code: "EE3413", type: "Lab", maxMarks: 20 }
  // ],

  // "IT": [
  //   { code: "CS3452", type: "Theory", maxMarks: 20 },
  //   { code: "CS3453", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "CS3454", type: "Theory", maxMarks: 20 },
  //   { code: "CS3455", type: "Lab+Theory", maxMarks: 20 },
  //   { code: "CS3456", type: "Theory", maxMarks: 20 },
  //   { code: "CS3457", type: "Theory", maxMarks: 20 },
  //   { code: "CS3458", type: "Lab", maxMarks: 20 },
  //   { code: "CS3459", type: "Lab", maxMarks: 20 }
  // ],

  // "MECHANICAL": [
  //   { code: "ME3491", type: "Theory", maxMarks: 20 },
  //   { code: "ME3451", type: "Theory", maxMarks: 20 },
  //   { code: "ME3492", type: "Theory", maxMarks: 20 },
  //   { code: "ME3493", type: "Theory", maxMarks: 20 },
  //   { code: "CE3491", type: "Theory", maxMarks: 20 },
  //   { code: "GE3451", type: "Theory", maxMarks: 20 },
  //   { code: "CE3481", type: "Lab", maxMarks: 20 },
  //   { code: "ME3461", type: "Lab", maxMarks: 20 }
  // ]
          }
        }
      }
    }
  }
];

export const CATEGORY_CODES = ['CD', 'PCDP', 'SM', 'AC', 'RPA', 'SPL', 'OT'];
export const SYSTEM_HEADER_LABELS = ["email address", "name", "register no", "department", "total"];
