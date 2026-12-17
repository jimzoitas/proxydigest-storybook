import{R as p}from"./RecipeAgentLanding-Cjgxv8rP.js";import"./iframe-rrSocka_.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CWsoeq8L.js";import"./landing-layout-B3pMUGo8.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-XlirqvKZ.js";import"./tooltip-BOuFNSLh.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CFi8OVn8.js";import"./ReactStore-Bh0GOZ_3.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CICH0yrE.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./useRenderElement-BFObgOOW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./useAnimationFrame-CN0VQa6R.js";import"./useOnMount-BZTwmXZB.js";import"./useTimeout-DENFLKEO.js";import"./useTransitionStatus-DdDUYgeE.js";import"./store-BNNKjPVJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DiRETjf5.js";import"./useBaseUiId-DeD9fSln.js";import"./safePolygon-71G7SXed.js";import"./useFocus-J-86Ycvi.js";import"./usePopupHandleStore-Dt8T1uC-.js";import"./FloatingPortalLite-AbTqXInH.js";import"./usePositioner-CxiHcXbI.js";import"./DirectionContext-uCzQZ_cT.js";import"./useRender-1-w79iKS.js";import"./separator-BztU6qMZ.js";import"./Separator-CcysCmhd.js";import"./button-Ds6BQuGF.js";import"./indicator-DhG2Ap7G.js";import"./Button-MT1bCCMa.js";import"./useButton-DwAMj3wM.js";import"./loader-circle-CfA4bhB0.js";import"./createLucideIcon-BRKMT2FJ.js";import"./plus-DVrQSa4I.js";import"./search-CsDie7IJ.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
