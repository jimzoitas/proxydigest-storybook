import{R as p}from"./RecipeAgentLanding-BE-bs8k6.js";import"./iframe-BGrzGH8q.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-DtR_iTWS.js";import"./landing-layout-D8W-gw2m.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BdNSIvO3.js";import"./tooltip-CqX62KC_.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-9astACDf.js";import"./ReactStore-BIDb7Pxj.js";import"./index-DTyQGeuP.js";import"./index-C6L-0tFr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-N81TDxoK.js";import"./useIsoLayoutEffect-CYsOOd49.js";import"./useRenderElement-BBkIDt0X.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1thNkoY.js";import"./with-selector-D2DMPS3T.js";import"./FloatingRootStore-DlXDNJyU.js";import"./useOpenChangeComplete-CK2SU7J3.js";import"./useAnimationFrame-Cj_KPkJJ.js";import"./useOnMount-CIRf7aXT.js";import"./useTimeout-DcIy0l5D.js";import"./useTransitionStatus-CpIyT6SW.js";import"./store-Uw5odi5y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C3ers6P_.js";import"./useBaseUiId-CnGNlUKN.js";import"./safePolygon-aWU72sSx.js";import"./useFocus-8NVTu9pg.js";import"./usePopupHandleStore-CRPqOUWQ.js";import"./FloatingPortalLite-hsP3yWUj.js";import"./usePositioner-BLJLL_Dz.js";import"./DirectionContext-3Z9vzXjs.js";import"./useRender-B6aaJ1tP.js";import"./separator-A3VJxkiO.js";import"./Separator-DxefmkLG.js";import"./button-Byl1B1_2.js";import"./indicator-BULCFvv8.js";import"./Button-CUq15Z3A.js";import"./useButton-DoNw6nma.js";import"./loader-circle-Cxis2zkO.js";import"./createLucideIcon-Bo6E_Hfg.js";import"./plus-C8h6gx4e.js";import"./search-C6NFOoRm.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
