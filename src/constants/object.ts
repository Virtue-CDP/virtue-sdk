import {
  COIN,
  COLLATERAL_COIN,
  PSM_COIN,
  PsmPoolObjectInfo,
  Rewarder,
  SharedObjectRef,
  VaultObjectInfo,
} from "@/types";

export type ConfigType = {
  COIN_TYPES: Record<COIN, string>;
  ORIGINAL_FRAMEWORK_PACKAGE_ID: string;
  ORIGINAL_VUSD_PACKAGE_ID: string;
  ORIGINAL_ORACLE_PACKAGE_ID: string;
  ORIGINAL_CDP_PACKAGE_ID: string;
  ORIGINAL_STABILITY_POOL_PACKAGE_ID: string;
  ORIGINAL_INCENTIVE_PACKAGE_ID?: string;
  ORIGINAL_POINT_PACKAGE_ID?: string;

  FRAMEWORK_PACKAGE_ID: string;
  VUSD_PACKAGE_ID: string;
  ORACLE_PACKAGE_ID: string;
  CDP_PACKAGE_ID: string;
  STABILITY_POOL_PACKAGE_ID: string;
  INCENTIVE_PACKAGE_ID?: string;
  POINT_PACKAGE_ID?: string;

  CLOCK_OBJ: SharedObjectRef;
  TREASURY_OBJ: SharedObjectRef;
  STABILITY_POOL_OBJ: SharedObjectRef;
  VAULT_REWARDER_REGISTRY_OBJ: SharedObjectRef;
  POOL_REWARDER_REGISTRY_OBJ: SharedObjectRef;

  CERT_RULE_PACKAGE_ID: string;
  CERT_NATIVE_POOL_OBJ: SharedObjectRef;
  CERT_METADATA_OBJ: SharedObjectRef;

  VCERT_RULE_PACKAGE_ID: string;
  VCERT_NATIVE_POOL_OBJ: SharedObjectRef;
  VCERT_METADATA_OBJ: SharedObjectRef;

  /**
   * Pyth Lazer. Optional: where these are absent `aggregatePrices` skips the
   * verify and the `pyth_lazer_rule::feed` call entirely, which is what testnet
   * does — there is no rule deployment there.
   */
  /** Pyth's `pyth_lazer` package; the verify entry is called here. */
  PYTH_LAZER_PACKAGE_ID?: string;
  /** Pyth's shared Lazer `State`, holding the trusted signer set. */
  PYTH_LAZER_STATE_OBJ?: SharedObjectRef;
  PYTH_LAZER_RULE_PACKAGE_ID?: string;
  PYTH_LAZER_RULE_CONFIG_OBJ?: SharedObjectRef;
  /** Coin symbol -> the Lazer feed id `pyth_lazer_rule` reads for it. */
  PYTH_LAZER_FEED_IDS?: Partial<Record<COLLATERAL_COIN, number>>;
  /**
   * The Lazer channel to request. Must be one the token is entitled to:
   * Virtue's grant allows nothing faster than `fixed_rate@1000ms`.
   */
  PYTH_LAZER_CHANNEL?: string;

  POINT_GLOBAL_CONFIG_OBJ: SharedObjectRef;
  POINT_MANAGER_OBJ: SharedObjectRef;

  STABILITY_POOL_TABLE_ID: string;
  STABILITY_POOL_REWARDERS: Rewarder[];

  VAULT_MAP: Record<COLLATERAL_COIN, VaultObjectInfo>;

  /**
   * Virtue PSM. Optional: testnet has no deployment, and the PSM methods throw
   * there rather than build a call to nothing.
   */
  PSM_PACKAGE_ID?: string;
  /**
   * The PSM module's witness type, keying its supply on the treasury. Must name
   * the package's original id: a `TypeName` keeps it across upgrades.
   */
  PSM_WITNESS_TYPE?: string;
  PSM_POOLS?: Partial<Record<PSM_COIN, PsmPoolObjectInfo>>;
};

export const CONFIG: Record<"mainnet" | "testnet", ConfigType> = {
  mainnet: {
    COIN_TYPES: {
      VUSD: "0xd3b63e603a78786facf65ff22e79701f3e824881a12fa3268d62a75530fe904f::vusd::VUSD",
      IOTA: "0x0000000000000000000000000000000000000000000000000000000000000002::iota::IOTA",
      stIOTA:
        "0x346778989a9f57480ec3fee15f2cd68409c73a62112d40a3efd13987997be68c::cert::CERT",
      iBTC: "0x387c459c5c947aac7404e53ba69541c5d64f3cf96f3bc515e7f8a067fb725b54::ibtc::IBTC",
      vIOTA:
        "0xe4abf8b6183c106282addbfb8483a043e1a60f1fd3dd91fb727fa284306a27fd::cert::CERT",
    },
    ORIGINAL_FRAMEWORK_PACKAGE_ID:
      "0x7400af41a9b9d7e4502bc77991dbd1171f90855564fd28afa172a5057beb083b",
    ORIGINAL_VUSD_PACKAGE_ID:
      "0xd3b63e603a78786facf65ff22e79701f3e824881a12fa3268d62a75530fe904f",
    ORIGINAL_ORACLE_PACKAGE_ID:
      "0x7eebbee92f64ba2912bdbfba1864a362c463879fc5b3eacc735c1dcb255cc2cf",
    ORIGINAL_CDP_PACKAGE_ID:
      "0xcdeeb40cd7ffd7c3b741f40a8e11cb784a5c9b588ce993d4ab86479072386ba1",
    ORIGINAL_STABILITY_POOL_PACKAGE_ID:
      "0xc7ab9b9353e23c6a3a15181eb51bf7145ddeff1a5642280394cd4d6a0d37d83b",
    ORIGINAL_INCENTIVE_PACKAGE_ID:
      "0x86aa277cf34776edba2ccf29b2c61a1b49d652a34c5a2321e787ca717412fd10",
    ORIGINAL_POINT_PACKAGE_ID:
      "0x745a1c670fd04d9e71b43a3593a855c79af5e6aa6979d1029f35ec9baa344c1e",

    FRAMEWORK_PACKAGE_ID:
      "0x7400af41a9b9d7e4502bc77991dbd1171f90855564fd28afa172a5057beb083b",
    VUSD_PACKAGE_ID:
      "0xd3b63e603a78786facf65ff22e79701f3e824881a12fa3268d62a75530fe904f",
    ORACLE_PACKAGE_ID:
      "0x7eebbee92f64ba2912bdbfba1864a362c463879fc5b3eacc735c1dcb255cc2cf",
    CDP_PACKAGE_ID:
      "0xb0ca01917f84a07774397395467fc2d56de377fab9d603cb79b82f062d1f6e9a",
    STABILITY_POOL_PACKAGE_ID:
      "0xe50fa492446245d9dd4bc61641a4ab2e72cd1276703d6ae8e41377a046b0929b",
    INCENTIVE_PACKAGE_ID:
      "0x86aa277cf34776edba2ccf29b2c61a1b49d652a34c5a2321e787ca717412fd10",
    POINT_PACKAGE_ID:
      "0x1fcc755517ad561839bcfe7cda75459b39881d9d54a75ba972ed00d0b635fc93",

    CLOCK_OBJ: {
      objectId:
        "0x0000000000000000000000000000000000000000000000000000000000000006",
      initialSharedVersion: 1,
      mutable: false,
    },
    TREASURY_OBJ: {
      objectId:
        "0x81f525f4fa5b2d3cf58677d3e39aabc4b0a1ca25cbba605033cfe417e47b0a16",
      initialSharedVersion: 22329876,
      mutable: true,
    },
    STABILITY_POOL_OBJ: {
      objectId:
        "0x6101272394511caf38ce5a6d120d3b4d009b6efabae8faac43aa9ac938cec558",
      initialSharedVersion: 22329903,
      mutable: true,
    },
    VAULT_REWARDER_REGISTRY_OBJ: {
      objectId:
        "0x453e1e9deb1873b3a79a9e60ce0c7ffe06b28387f4b1d9f8afaf7d4c8e1c7462",
      initialSharedVersion: 196734342,
      mutable: false,
    },
    POOL_REWARDER_REGISTRY_OBJ: {
      objectId:
        "0x7e63835296d4585c98c29afcd9cb45fe96da04cf09c8235b26135ecac245515c",
      initialSharedVersion: 196734342,
      mutable: false,
    },
    CERT_RULE_PACKAGE_ID:
      "0x01edb9afe0663b8762d2e0a18923df8bee98d28f3a60ac56ff67a27bbf53a7ac",
    CERT_NATIVE_POOL_OBJ: {
      objectId:
        "0x02d641d7b021b1cd7a2c361ac35b415ae8263be0641f9475ec32af4b9d8a8056",
      initialSharedVersion: 19,
      mutable: false,
    },
    CERT_METADATA_OBJ: {
      objectId:
        "0x8c25ec843c12fbfddc7e25d66869f8639e20021758cac1a3db0f6de3c9fda2ed",
      initialSharedVersion: 19,
      mutable: false,
    },

    VCERT_RULE_PACKAGE_ID:
      "0x2c3317331b7a1daa69588fb0ab73c1335dba3cb29aa3d3fdc8e80985654312cc",
    VCERT_NATIVE_POOL_OBJ: {
      objectId:
        "0xb435fa61ee8d5473ab36de02c88756f8c74fcc031b4e3a2fe2a6647bb06b2872",
      initialSharedVersion: 427133775,
      mutable: false,
    },
    VCERT_METADATA_OBJ: {
      objectId:
        "0xb45b32d8d58c6499795036faa92b0561c6df089cdd4fc6ae8a0543981a698bf1",
      initialSharedVersion: 427133775,
      mutable: false,
    },

    PYTH_LAZER_PACKAGE_ID:
      "0x8aa43bd5c14eac8de636e2106f53a1cc9dc2bc0e1a1ad51c9846a0b167552e29",
    PYTH_LAZER_STATE_OBJ: {
      objectId:
        "0xbfaaf85f467dd5d9af0f064afb61ceb8c5f0f27c480d4a68ccd4d85cf1c634fb",
      initialSharedVersion: 698963331,
      mutable: false,
    },
    PYTH_LAZER_RULE_PACKAGE_ID:
      "0x24e3bae5be0985b32336a5cea2ff95304b1d5cf99dc1f28d6e0acb3eb65209bd",
    PYTH_LAZER_RULE_CONFIG_OBJ: {
      objectId:
        "0xb37d447c7fa5ac24c740ef49abe828ce34c6d2bf227879034a97f94afbb0e6b4",
      initialSharedVersion: 821170473,
      mutable: false,
    },
    PYTH_LAZER_FEED_IDS: {
      IOTA: 70,
      iBTC: 1,
    },
    PYTH_LAZER_CHANNEL: "fixed_rate@1000ms",

    POINT_GLOBAL_CONFIG_OBJ: {
      objectId:
        "0x86f95e88bcc50edbd930153079db969e92f050c887d7d4b4642a08cbb04d8787",
      initialSharedVersion: 126182186,
      mutable: false,
    },
    POINT_MANAGER_OBJ: {
      objectId:
        "0xc90ae64074625de2380317105548d930313766875eabfc3aa1a26e7d387dd45c",
      initialSharedVersion: 153071646,
      mutable: false,
    },
    STABILITY_POOL_TABLE_ID:
      "0x6dd808c50bab98757f7523562bdef7d33d506bb447ea9e708072bf13a5e29f02",
    // Rewards moved from stIOTA to vIOTA on 2026-11-30. The stIOTA rewarders
    // no longer emit but stay registered on chain (there is no remove), so
    // every pool and stIOTA-vault tx must still update them, and they hold
    // rewards users have yet to claim. Same for VAULT_MAP.stIOTA.rewarders.
    STABILITY_POOL_REWARDERS: [
      {
        objectId:
          "0xd34d8de1558ebd521382a92fa4824bb00cf97cdfaba2a0a9843f2e5a03b4e430",
        mutable: true,
        initialSharedVersion: 196762084,
        rewardSymbol: "stIOTA",
      },
      {
        objectId:
          "0xaf3a78fa74cab4013c6d5e81d537d44fcfed05c6bf0cdcf588ce8302389826e2",
        mutable: true,
        initialSharedVersion: 920579359,
        rewardSymbol: "vIOTA",
      },
    ],

    VAULT_MAP: {
      IOTA: {
        priceAggregater: {
          objectId:
            "0x052c40b4e8f16df5238457f3a7b3b0eeaa49c6bc8acc22f6a7790ab32495b2c6",
          initialSharedVersion: 22329880,
          mutable: false,
        },
        vault: {
          objectId:
            "0xaf306be8419cf059642acdba3b4e79a5ae893101ae62c8331cefede779ef48d5",
          initialSharedVersion: 22329895,
          mutable: true,
        },
      },
      stIOTA: {
        priceAggregater: {
          objectId:
            "0x8c730f64aa369eed69ddf7eea39c78bf0afd3f9fbb4ee0dfe457f6dea5a0f4ed",
          initialSharedVersion: 22329881,
          mutable: false,
        },
        vault: {
          objectId:
            "0xc9cb494657425f350af0948b8509efdd621626922e9337fd65eb161ec33de259",
          initialSharedVersion: 22329896,
          mutable: true,
        },
        rewarders: [
          {
            objectId:
              "0x5752324b10b19792528af301bd65128f22dc30562e8a67b9e33da49bd7aff1d9",
            initialSharedVersion: 196762083,
            mutable: true,
            rewardSymbol: "stIOTA",
          },
          {
            objectId:
              "0xc4fb8eeae4cbe09db2e9de62f064156ac5cb76dba3ad22dfd2f78551c5c64d60",
            initialSharedVersion: 920579359,
            mutable: true,
            rewardSymbol: "vIOTA",
          },
        ],
      },
      iBTC: {
        priceAggregater: {
          objectId:
            "0x8a00ca5bae51c5d001e92e5b2188b7ec20a1c530aeac327b3ab86049bf9540ed",
          initialSharedVersion: 172291113,
          mutable: false,
        },
        vault: {
          objectId:
            "0xcc094d9e3b491b0c943bb18daf07a49bd951f34688f9610d90982de06fc0c5c9",
          initialSharedVersion: 172291112,
          mutable: true,
        },
      },
      vIOTA: {
        priceAggregater: {
          objectId:
            "0xe5fbc659022066c53f8143e42c604b561719990a1eca76e06bb284f8791d8cc9",
          initialSharedVersion: 432886623,
          mutable: false,
        },
        vault: {
          objectId:
            "0x53b6405d2672be1e73f8ddea1766dbda57f1fed677be58fbfedc9fdddaafdd26",
          initialSharedVersion: 437023773,
          mutable: true,
        },
        rewarders: [
          {
            objectId:
              "0xec6d445fe5ebe7d26af724964329bce1e72e28455e437a28dfd3d1c5e474a6f6",
            initialSharedVersion: 920579360,
            mutable: true,
            rewardSymbol: "vIOTA",
          },
        ],
      },
    },

    PSM_PACKAGE_ID:
      "0x3553aff52bad6b066d76bfe0d7a397772a83eb9bea8a8c9ae6b72d75c52defe3",
    PSM_WITNESS_TYPE:
      "0x3553aff52bad6b066d76bfe0d7a397772a83eb9bea8a8c9ae6b72d75c52defe3::witness::VirtuePSM",
    PSM_POOLS: {
      USDT0: {
        coinType:
          "0x25afeacdd3b0e757ae40aa4b9852261003e1dffeeb37d2c4f2904bb809807ac9::usdt0::USDT0",
        decimal: 6,
        pool: {
          objectId:
            "0xaf5fe5146d22ae8521e7597d6933a11eff09886d7ed292145ab264b738084465",
          initialSharedVersion: 821170474,
          mutable: true,
        },
      },
    },
  },
  testnet: {
    COIN_TYPES: {
      VUSD: "0x3fbd238eea1f4ce7d797148954518fce853f24a8be01b47388bfa2262602fefa::vusd::VUSD",
      IOTA: "0x0000000000000000000000000000000000000000000000000000000000000002::iota::IOTA",
      stIOTA:
        "0x14f9e69c0076955d5a056260c9667edab184650dba9919f168a37030dd956dc6::cert::CERT",
      iBTC: "",
      vIOTA: "",
    },
    ORIGINAL_FRAMEWORK_PACKAGE_ID:
      "0x5e1fb08bd2360286cd13dd174f6d17aa8871b08906aa8001079199ad62ad81b1",
    ORIGINAL_VUSD_PACKAGE_ID:
      "0x3fbd238eea1f4ce7d797148954518fce853f24a8be01b47388bfa2262602fefa",
    ORIGINAL_ORACLE_PACKAGE_ID:
      "0x2cac3390862418a4db51e868d1edc9b08688121434042209e70c6f88ace13de2",
    ORIGINAL_CDP_PACKAGE_ID:
      "0x718a06666424bd031790eb421a2ac1e0b4e0c3ff7a84e455124d65109b1a6a74",
    ORIGINAL_STABILITY_POOL_PACKAGE_ID:
      "0x8a1cdc065cbd8f59e182dd72d4cb653adcec29e29b8204e8c3f0289cf8eb5a8f",

    FRAMEWORK_PACKAGE_ID:
      "0x5e1fb08bd2360286cd13dd174f6d17aa8871b08906aa8001079199ad62ad81b1",
    VUSD_PACKAGE_ID:
      "0x3fbd238eea1f4ce7d797148954518fce853f24a8be01b47388bfa2262602fefa",
    ORACLE_PACKAGE_ID:
      "0x2cac3390862418a4db51e868d1edc9b08688121434042209e70c6f88ace13de2",
    CDP_PACKAGE_ID:
      "0x718a06666424bd031790eb421a2ac1e0b4e0c3ff7a84e455124d65109b1a6a74",
    STABILITY_POOL_PACKAGE_ID:
      "0x8a1cdc065cbd8f59e182dd72d4cb653adcec29e29b8204e8c3f0289cf8eb5a8f",

    CLOCK_OBJ: {
      objectId:
        "0x0000000000000000000000000000000000000000000000000000000000000006",
      initialSharedVersion: 1,
      mutable: false,
    },
    TREASURY_OBJ: {
      objectId:
        "0x47ad134052f120a1153e1f83346d6972ceb5088c1e09b936c816f0f5a26f887b",
      initialSharedVersion: 265495161,
      mutable: true,
    },
    STABILITY_POOL_OBJ: {
      objectId:
        "0xcdc4dca9a7a481d5f9f586177ca75d34a62d9c9371c97a3f4fb330a13d8995b4",
      initialSharedVersion: 265495176,
      mutable: true,
    },
    VAULT_REWARDER_REGISTRY_OBJ: {
      objectId: "",
      initialSharedVersion: 0,
      mutable: false,
    },
    POOL_REWARDER_REGISTRY_OBJ: {
      objectId: "",
      initialSharedVersion: 0,
      mutable: false,
    },

    CERT_RULE_PACKAGE_ID:
      "0x5bf6e3d810d19ceb4fa03d750e8e2785357cfddb58089cd78acf9a309b9b72ec",
    CERT_NATIVE_POOL_OBJ: {
      objectId:
        "0xe9d03191a150269de0740c9194f0de45a560432dbc972bcb2460813ce843dcaa",
      initialSharedVersion: 241105314,
      mutable: false,
    },
    CERT_METADATA_OBJ: {
      objectId:
        "0xf77ffe15ad2dfd2f24553f8e94b0e7dc85450326e60e62546adb80998f56de46",
      initialSharedVersion: 241105314,
      mutable: false,
    },
    POINT_GLOBAL_CONFIG_OBJ: {
      objectId: "",
      initialSharedVersion: 0,
      mutable: false,
    },
    POINT_MANAGER_OBJ: {
      objectId: "",
      initialSharedVersion: 0,
      mutable: false,
    },
    VCERT_RULE_PACKAGE_ID: "",
    VCERT_NATIVE_POOL_OBJ: {
      objectId: "",
      initialSharedVersion: 0,
      mutable: false,
    },
    VCERT_METADATA_OBJ: {
      objectId: "",
      initialSharedVersion: 0,
      mutable: false,
    },
    STABILITY_POOL_TABLE_ID:
      "0xde5e356ae1dbe072f5fec0c006c29ff99c04647233e2e8bb6a295f3418a5c386",
    STABILITY_POOL_REWARDERS: [],
    VAULT_MAP: {
      IOTA: {
        priceAggregater: {
          objectId:
            "0xcbad09b5520711d5d56032e079daabaf672b794508af338b1d02b746864d9d0f",
          initialSharedVersion: 265495168,
          mutable: false,
        },
        vault: {
          objectId:
            "0xa499e1273f818acb344c688843edee6a1fec2527c83e557a05fa686111815e24",
          initialSharedVersion: 265495180,
          mutable: true,
        },
      },
      stIOTA: {
        priceAggregater: {
          objectId:
            "0x049ead4145f6152fbdea6f26bfddccb89ef25b2f5920ef6d667bce0eb7b7bdd5",
          initialSharedVersion: 265495169,
          mutable: false,
        },
        vault: {
          objectId:
            "0x729bf70da0e17a8c1caefbf6c1f9f09c04c6075f22250500b8fc7efe97cd7afb",
          initialSharedVersion: 265495181,
          mutable: true,
        },
        rewarders: [],
      },
      // No iBTC on testnet: empty refs, like vIOTA below. The ids iBTC used to
      // carry here were mainnet objects, which a testnet RPC cannot resolve.
      iBTC: {
        priceAggregater: {
          objectId: "",
          initialSharedVersion: 0,
          mutable: false,
        },
        vault: {
          objectId: "0",
          initialSharedVersion: 0,
          mutable: false,
        },
      },
      vIOTA: {
        priceAggregater: {
          objectId: "",
          initialSharedVersion: 0,
          mutable: false,
        },
        vault: {
          objectId: "0",
          initialSharedVersion: 0,
          mutable: false,
        },
        rewarders: [],
      },
    },
  },
};
