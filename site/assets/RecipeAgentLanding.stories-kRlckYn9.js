import{R as p}from"./RecipeAgentLanding-B775tUBG.js";import"./iframe-8tNZV8IJ.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BFQraYDY.js";import"./landing-layout-D7xCWvUX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CXW6gkAe.js";import"./tooltip-Druj-IEC.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DRdS6M30.js";import"./ReactStore-BwT4M5AB.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cov85E2v.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./useRenderElement-GtHj1aqf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DrI51PYI.js";import"./with-selector-CmbLLg-f.js";import"./FloatingRootStore-DPh5OKxh.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./useAnimationFrame-Bmkl5miu.js";import"./useOnMount-B6MmVUgy.js";import"./useTimeout-B4N2b5wq.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./store-BBC9MQ9Z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ouEAwrOB.js";import"./useBaseUiId-D3pNkOp5.js";import"./safePolygon-Vtnds-sq.js";import"./useFocus-DVmavEY1.js";import"./usePopupHandleStore-BhwDj0Kx.js";import"./FloatingPortalLite-ColoJukl.js";import"./usePositioner-dEnW9z9o.js";import"./DirectionContext-Dwvp0TYC.js";import"./useRender-C6wwvMOj.js";import"./separator-qtPzLu_r.js";import"./Separator-DfS-JKbi.js";import"./button-DaCi0a2h.js";import"./indicator-DuHTUw6w.js";import"./Button-BjJUZJw9.js";import"./useButton-DnIU5dO5.js";import"./loader-circle-DwPUxxCi.js";import"./createLucideIcon-1Q_U0Jfj.js";import"./plus-B2f1gf41.js";import"./search-YbtqwgPR.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
