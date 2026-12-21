import{R as p}from"./RecipeAgentLanding-1vmuPw9J.js";import"./iframe-e4GkndCw.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CI8gkVlD.js";import"./landing-layout-w8KPNJfO.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-D2EZfBDo.js";import"./tooltip-3mX56sGr.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DuF8dQDr.js";import"./ReactStore-CqRh0BzA.js";import"./index-BrUW40lK.js";import"./index-y0pqZEJY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CdR_ojJS.js";import"./useIsoLayoutEffect-eQlzcyxz.js";import"./useRenderElement-CIorEerc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-44864n22.js";import"./with-selector-DhD6NOJ8.js";import"./FloatingRootStore-BT8ANM8k.js";import"./useOpenChangeComplete-Dew7RMG-.js";import"./useAnimationFrame-CcxU5xID.js";import"./useOnMount-B1gzZUP7.js";import"./useTimeout-D1mTJjOu.js";import"./useTransitionStatus-ACFbRIoP.js";import"./store-BNKNej4X.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-5aIXhhS9.js";import"./useBaseUiId-CL5lvkCs.js";import"./safePolygon-CLyXM2LM.js";import"./useFocus-Cpp3CRHv.js";import"./usePopupHandleStore-Og020DOz.js";import"./FloatingPortalLite-DnJhP3_o.js";import"./usePositioner-DhGL-nnj.js";import"./DirectionContext-BjWJHpT0.js";import"./useRender-Dcr7145s.js";import"./separator-BydK7_UQ.js";import"./Separator-Bpn8Tjjk.js";import"./button-rN-B7r-i.js";import"./indicator-Cv8H8uuS.js";import"./Button-Caiqi9EH.js";import"./useButton-Cu4NxQw5.js";import"./loader-circle-DKYHTCU-.js";import"./createLucideIcon-Zgh6Z72Q.js";import"./plus-BHAc-Saa.js";import"./search-DDxKU0qW.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
