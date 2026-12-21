import{R as p}from"./RecipeAgentLanding-DBbcC5Qv.js";import"./iframe-BShXrneM.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CpB5q_vP.js";import"./landing-layout--DwBDtK0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-C4VVSmyM.js";import"./tooltip-CXBSA5A8.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CTBnjZT4.js";import"./ReactStore-DsYUZiZV.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BdeZAc8Z.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./useRenderElement-DuMzNHJd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1ncqkaL.js";import"./with-selector-DRuf0M_r.js";import"./FloatingRootStore-BM1xKx_d.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./useAnimationFrame-CJbIQ794.js";import"./useOnMount-DeHNLZXd.js";import"./useTimeout-DzScB44P.js";import"./useTransitionStatus-CxXVoRn0.js";import"./store-CrdniPdT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DesQEiyj.js";import"./useBaseUiId-8nHb-tA0.js";import"./safePolygon-DxBAJ0Jh.js";import"./useFocus-By52VOKD.js";import"./usePopupHandleStore-DkH66gze.js";import"./FloatingPortalLite-BnpSq7C0.js";import"./usePositioner-HsSXM_wV.js";import"./DirectionContext-XpQRyNOS.js";import"./useRender-u0gAJH20.js";import"./separator-R2uEy-DZ.js";import"./Separator-DSld3x-W.js";import"./button-DIeiS19v.js";import"./indicator-T0DrY_gm.js";import"./Button-DXBuRcX5.js";import"./useButton-Dc0Vk7TR.js";import"./loader-circle-8FhFwU7C.js";import"./createLucideIcon-_ylqrHef.js";import"./plus-D5eo6E_N.js";import"./search-BLhbdlE_.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
