import{R as p}from"./RecipeAgentLanding-Cz8Wu15q.js";import"./iframe-DEU6feR7.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BL3HDw0A.js";import"./landing-layout-l5v8U_xr.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CiOhV1IE.js";import"./tooltip-DG0B_73a.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DiV8j4_e.js";import"./ReactStore-m4hFJkwo.js";import"./index-BhTKgOFO.js";import"./index-ClDh2sqE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-By99HkhO.js";import"./useIsoLayoutEffect-eFirgy1f.js";import"./useRenderElement-BkwgBjv5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CZnoxNM6.js";import"./with-selector-oBD7t6M3.js";import"./FloatingRootStore-BplwVm67.js";import"./useOpenChangeComplete-BU5jD-gp.js";import"./useAnimationFrame-DpZaAVFN.js";import"./useOnMount-BTQSj1vw.js";import"./useTimeout-BK4yzbXL.js";import"./useTransitionStatus-DId1IvSK.js";import"./store-Bddl6mZE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D9Z_UHGo.js";import"./useBaseUiId-CQKxJGPl.js";import"./safePolygon-DowsUfG4.js";import"./useFocus-LBq6XVRl.js";import"./usePopupHandleStore-C5w3HJGQ.js";import"./FloatingPortalLite-BwNgVSpq.js";import"./usePositioner-BwnjFPP8.js";import"./DirectionContext-DcBZpP7w.js";import"./useRender-B8yt_rVq.js";import"./separator-T4yl9V-u.js";import"./Separator-xMiek27W.js";import"./button-Bsx-VRRI.js";import"./indicator-DpROf2iH.js";import"./Button-DnB8FwQv.js";import"./useButton-D0JKX7xW.js";import"./loader-circle-Co85YF5g.js";import"./createLucideIcon-BWTJZ1Gi.js";import"./plus-CtZ6-fyU.js";import"./search-D9638hbn.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
