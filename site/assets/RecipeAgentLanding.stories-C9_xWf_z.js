import{R as p}from"./RecipeAgentLanding-B0LP1hRX.js";import"./iframe-DrVHGQTi.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CFIUwX0u.js";import"./landing-layout-eocVqzHw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-E_JVvYki.js";import"./tooltip-aJmhmkLX.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-7eSmx_le.js";import"./ReactStore-CGIy5z1j.js";import"./index-Bn9Vl61y.js";import"./index-2KtG9tYN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-KXV5NgUz.js";import"./useIsoLayoutEffect-DdFFTorP.js";import"./useRenderElement-BqAFaMvb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-wqCX8BAK.js";import"./with-selector-BsU0TJXl.js";import"./FloatingRootStore-CS2Smsa1.js";import"./useOpenChangeComplete-wVZLChxe.js";import"./useAnimationFrame-DtCf9y7L.js";import"./useOnMount-8SjbiXHe.js";import"./useTimeout-Pvs290cT.js";import"./useTransitionStatus-S3jYX3vo.js";import"./store-C-5NtYCD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9D_JNRH.js";import"./useBaseUiId-VOMxHd2G.js";import"./safePolygon-ADcfes9t.js";import"./useFocus-B8246p3u.js";import"./usePopupHandleStore-DU0r-Jfs.js";import"./FloatingPortalLite-CHvXxFeg.js";import"./usePositioner-BrPzx-k6.js";import"./DirectionContext-D6QFpV7Y.js";import"./useRender-D3zMH--z.js";import"./separator-ipg1Ml2a.js";import"./Separator-DykHxGPh.js";import"./button-C_gTV0_I.js";import"./indicator-lPTLts2z.js";import"./Button-BoxyJSz5.js";import"./useButton-CqohSufa.js";import"./loader-circle-Car49W5z.js";import"./createLucideIcon-DOHvgQcE.js";import"./plus-CKucN07O.js";import"./search-CxJJ5lEF.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
