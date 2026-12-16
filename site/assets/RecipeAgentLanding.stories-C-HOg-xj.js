import{R as p}from"./RecipeAgentLanding-k2IWJSCp.js";import"./iframe-snrmB4nh.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-lcwFJqn8.js";import"./landing-layout-SotlpeuO.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CzG_S1g2.js";import"./tooltip-CiKZxGJb.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-C5_60GmH.js";import"./ReactStore-CoYVv9W-.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DZjOfIx7.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./useRenderElement-BMqBeobL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-vjcbC3Vq.js";import"./with-selector-D4gKcW_y.js";import"./FloatingRootStore-ev8v7zzF.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./useAnimationFrame-D51Dap7G.js";import"./useOnMount-DDNdZcNC.js";import"./useTimeout-BBQymEmj.js";import"./useTransitionStatus-BVZuZOle.js";import"./store-CTYNcLWf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-xzBFxz3Q.js";import"./useBaseUiId-DGqih4xV.js";import"./safePolygon-D1J0rEKB.js";import"./useFocus-BmOpTAs9.js";import"./usePopupHandleStore-D53L32OC.js";import"./FloatingPortalLite-DTH5wfu0.js";import"./usePositioner-BiH-K8TK.js";import"./DirectionContext-DfNlpfU_.js";import"./useRender-oz-3--eE.js";import"./separator-Bj7WH9vC.js";import"./Separator-Dq5OxDhA.js";import"./button-B0QC-gPM.js";import"./indicator-C9LQLtUe.js";import"./Button-D4un3TI7.js";import"./useButton-DmX1Tacp.js";import"./loader-circle-DayO175s.js";import"./createLucideIcon-DuQp4mt0.js";import"./plus-bS2ek-o5.js";import"./search-c9SV0nhc.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
