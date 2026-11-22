import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { registerFonts, subplots } from "mpl";
import { interRegular } from "mpl/fonts/inter-regular";
import { interBold } from "mpl/fonts/inter-bold";
import { Type } from "typebox";
import { validateChart } from "./validation.ts";

const coordinates = Type.Array(Type.Number(), {
  minItems: 2,
  maxItems: 10_000,
});

export default function (pi: ExtensionAPI) {
  registerFonts(interRegular, interBold);
  pi.registerTool({
    name: "chart",
    label: "Chart",
    exposure: "codemode",
    description:
      "Render one line chart as a 640×480 PNG. x and y must have equal lengths (2–10000), with finite numbers. Optional title: at most 120 characters. Show it with image(await tools.chart({x:[0,1,2],y:[0,1,0],title:'Example'})).",
    parameters: Type.Object({
      x: coordinates,
      y: coordinates,
      title: Type.Optional(Type.String({ maxLength: 120 })),
    }, { additionalProperties: false }),
    outputSchema: Type.Object({
      type: Type.Literal("image"),
      data: Type.String(),
      mimeType: Type.Literal("image/png"),
    }),
    async execute(_toolCallId, params, signal) {
      signal?.throwIfAborted();
      validateChart(params);
      const [fig, ax] = subplots({
        figsize: [6.4, 4.8], dpi: 100,
        style: "pro-dark",
        rc: {
          "figure.facecolor": "none",
          "axes.facecolor": "none",
          "axes.prop_cycle": ["#93a9eb", "#c2a1ed", "#e9ad8b"],
          "axes.titleweight": "bold",
          "axes.titlecolor": "#c6c9e1",
          "xtick.labelcolor": "#a6adc8",
          "ytick.labelcolor": "#a6adc8",
          "axes.edgecolor": "#45475a",
          "grid.color": "#45475a",
        },
      });
      ax.plot(params.x, params.y);
      if (params.title !== undefined) ax.set_title(params.title);
      const data = Buffer.from(fig.toPNGSync()).toString("base64");
      return {
        content: [{ type: "text", text: "Rendered line chart (640×480 PNG)." }],
        details: undefined,
        structuredContent: { type: "image", data, mimeType: "image/png" },
      };
    },
  });
}
