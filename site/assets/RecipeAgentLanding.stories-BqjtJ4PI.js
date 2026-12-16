import{R as p}from"./RecipeAgentLanding-DcSUFQuI.js";import"./iframe-D8FNQgxf.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CiX1zNw0.js";import"./landing-layout-8G18QQu3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-vU0wctBt.js";import"./tooltip-DmN2K7dZ.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BXz3v6JZ.js";import"./ReactStore-DvAR2Iu1.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CVoeFi1e.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./useRenderElement-BO4PJQui.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClJkr2Fz.js";import"./with-selector-B2FOxClz.js";import"./FloatingRootStore-DscUMh4G.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./useAnimationFrame-E7kvnAU4.js";import"./useOnMount-CJNdQ3_g.js";import"./useTimeout-CosnqtH5.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./store-CMZ042Xx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Ba0i8lPe.js";import"./useBaseUiId-8-y_KJNT.js";import"./safePolygon-C51KduxO.js";import"./useFocus-BHfZJB_Q.js";import"./usePopupHandleStore-BMlT8C6J.js";import"./FloatingPortalLite-z2Bnv2Yp.js";import"./usePositioner-ZqYVIsRV.js";import"./DirectionContext-CQsR29Ip.js";import"./useRender-m0vEKkkW.js";import"./separator-DWCT_q6Q.js";import"./Separator-DVsnBrHz.js";import"./button-B4lR2rJN.js";import"./indicator-B8vXzlEJ.js";import"./Button-CmEbQeKU.js";import"./useButton-C2XSa-da.js";import"./loader-circle-pQEcPhxN.js";import"./createLucideIcon-CGR1Q9zB.js";import"./plus-CCLYGhhD.js";import"./search-Bj5ySLRZ.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
