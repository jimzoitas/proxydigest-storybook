import{R as p}from"./RecipeAgentLanding-itJ1Fym0.js";import"./iframe-XxF9dt-U.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DBzLyPgf.js";import"./landing-layout-_PIwbfva.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-y17OPhA3.js";import"./tooltip-DgXtSBHb.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-B1lIUkjQ.js";import"./ReactStore-CCeoLRuS.js";import"./index-DQFL-ofj.js";import"./index-i0oDW5Fb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DHLvyp9G.js";import"./useIsoLayoutEffect-C9hI8q6D.js";import"./useRenderElement-BpZaHMlo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cg7VvDri.js";import"./with-selector-BIhIWiBv.js";import"./FloatingRootStore-C2nwFtV8.js";import"./useOpenChangeComplete-Bntxk6g_.js";import"./useAnimationFrame-BXLZTBJy.js";import"./useOnMount-CNC2t8lt.js";import"./useTimeout-S7T4Hso9.js";import"./useTransitionStatus-DjaGd8wN.js";import"./store-CgkvZq98.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B4eak_Um.js";import"./useBaseUiId-e8JRI_Ie.js";import"./safePolygon-UlnLhuIe.js";import"./useFocus-5VJ3CM5K.js";import"./usePopupHandleStore-WGC7qMO_.js";import"./FloatingPortalLite-CQrLonvi.js";import"./usePositioner-Cuq9Ihmb.js";import"./DirectionContext-CZz6ZfO6.js";import"./useRender-ICZryJYN.js";import"./separator-BL-5H1rt.js";import"./Separator-CuiS8_RN.js";import"./button-BesubXzC.js";import"./loader-circle-CGsCx9vp.js";import"./createLucideIcon-CJOPoxbb.js";import"./sparkle-rAcu18Ge.js";import"./plus-CzcW7xJK.js";import"./sparkles-D6tpFVjo.js";import"./indicator-BK8Px2FV.js";import"./Button-BE4aXHh3.js";import"./useButton-eDY9yGZj.js";import"./search-Cjt-ysEb.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,lt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", {
      level: 1
    })).toHaveTextContent("Welcome!");
    await expect(canvas.getByRole("heading", {
      level: 1
    }).closest("[data-action-spacing=compact]")).not.toBeNull();
    await expect(canvas.queryByText(/early access/i)).toBeNull();
    await userEvent.click(canvas.getByRole("button", {
      name: "New recipe"
    }));
    await expect(args.onCreate).toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", {
      name: "Modify recipe"
    }));
    await expect(args.onModify).toHaveBeenCalled();
  }
}`,...o.parameters?.docs?.source}}};const st=["FormulationAndAgentic"];export{o as FormulationAndAgentic,st as __namedExportsOrder,lt as default};
