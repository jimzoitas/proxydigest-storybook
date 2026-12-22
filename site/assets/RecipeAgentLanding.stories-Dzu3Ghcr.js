import{R as p}from"./RecipeAgentLanding-YwYX8cjg.js";import"./iframe-immX5XYj.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-Db1hi92L.js";import"./landing-layout-DVL_TEKn.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-Bb6-2_cM.js";import"./tooltip-DlrIEUWb.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-D8eZDz7k.js";import"./ReactStore-C1XmELXZ.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CN0CS1f1.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./useRenderElement-BafIqLDt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BKr-hdue.js";import"./with-selector-Bx7zGFyi.js";import"./FloatingRootStore-D6x1x6sP.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./useAnimationFrame-DgRoMwr8.js";import"./useOnMount-YfYh1iFm.js";import"./useTimeout-B5GtIAOU.js";import"./useTransitionStatus-CEaqHwq2.js";import"./store-CZ0FXbv3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-jzFnt_3N.js";import"./useBaseUiId-BoyN5mhH.js";import"./safePolygon-x0BLhn--.js";import"./useFocus-CBOBflQQ.js";import"./usePopupHandleStore-B9ImbIMc.js";import"./FloatingPortalLite-CLHKJptn.js";import"./usePositioner-Cegw36ch.js";import"./DirectionContext-BpDjMbUI.js";import"./useRender-Dbr74T2c.js";import"./separator-CADol8LH.js";import"./Separator-DOMacyOB.js";import"./button-DxAed1mB.js";import"./indicator-Bqe8Iz6K.js";import"./Button-i7VfapRq.js";import"./useButton-DDSMiFMt.js";import"./loader-circle-BTdcChIM.js";import"./createLucideIcon-5PtV2NKY.js";import"./plus-CFhYUiow.js";import"./search-ipqF4nNY.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const ct=["FormulationAndAgentic"];export{o as FormulationAndAgentic,ct as __namedExportsOrder,mt as default};
