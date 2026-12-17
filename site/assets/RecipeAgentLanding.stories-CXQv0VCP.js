import{R as p}from"./RecipeAgentLanding-VgUX5LKL.js";import"./iframe-BD2waNhn.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BVTegaNH.js";import"./landing-layout-Dh9fcs3C.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DblU7AND.js";import"./tooltip-l9KfCCoz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-45sSzw6o.js";import"./ReactStore-Ct5ltOk5.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-3SJbOl0o.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./useRenderElement--alhCZoI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CEcGk5rx.js";import"./with-selector-CcFHducS.js";import"./FloatingRootStore-CShdPg6L.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./useAnimationFrame-wXGdSPdm.js";import"./useOnMount-iKa73IdU.js";import"./useTimeout-BD5VG56h.js";import"./useTransitionStatus-BaSC4M8s.js";import"./store-8KTvJWRm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./useBaseUiId-DTlDAW_s.js";import"./safePolygon-yXvJXQSi.js";import"./useFocus-CYM-h7oz.js";import"./usePopupHandleStore-C-t9O60c.js";import"./FloatingPortalLite-hhqiQbwy.js";import"./usePositioner-CD4wEun3.js";import"./DirectionContext-D4Hxc89L.js";import"./useRender-d2jbbT91.js";import"./separator-BaLSSOYr.js";import"./Separator-C6tA-HA_.js";import"./button-DNJC9x92.js";import"./indicator-DaSX2zhJ.js";import"./Button-ChaSppOF.js";import"./useButton-PN3D1Buh.js";import"./loader-circle-Ds-LCrPr.js";import"./createLucideIcon-PwXM0laG.js";import"./plus-FQkLwHWa.js";import"./search-BUPuR5Ju.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
