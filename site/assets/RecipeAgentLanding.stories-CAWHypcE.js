import{R as p}from"./RecipeAgentLanding-BUpkCjjT.js";import"./iframe-8giiUca0.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BsWPXkYw.js";import"./landing-layout-CZg2jahV.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DhFBcPd4.js";import"./tooltip-BALOlr7L.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Dsee6Lul.js";import"./ReactStore-D_jgBNT6.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DwrMxe_0.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./useRenderElement-D871uJlz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-g1UMCjhE.js";import"./with-selector-DyKZ7KoU.js";import"./FloatingRootStore-C_THYSha.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./useAnimationFrame-BN2mE4s4.js";import"./useOnMount-f8jPDTbI.js";import"./useTimeout-CiOKA0Ow.js";import"./useTransitionStatus-D-9MVNkT.js";import"./store-CQQCkQ3M.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./useBaseUiId-DEDWg-gg.js";import"./safePolygon-BMko0zK9.js";import"./useFocus-DFQsOQV6.js";import"./usePopupHandleStore-DN6nhIYI.js";import"./FloatingPortalLite-CClgXSJp.js";import"./usePositioner-DeEWtE75.js";import"./DirectionContext-CTx26Nb_.js";import"./useRender-7qcEVVOd.js";import"./separator-CVx7cE3F.js";import"./Separator-Yp28yfdk.js";import"./button-CN1zMHH9.js";import"./indicator-g4GNcmnQ.js";import"./Button-CnTbqqkM.js";import"./useButton-Dltlc5pp.js";import"./loader-circle-BfLcYm-7.js";import"./createLucideIcon-DLX_PaVS.js";import"./plus-BQ2b-4pe.js";import"./search-BgVQWeJW.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
