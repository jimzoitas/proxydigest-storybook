import{R as p}from"./RecipeAgentLanding-Eoziaz7t.js";import"./iframe-FUMz6OG1.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-BaubqwPe.js";import"./landing-layout-Cr1fPS-Q.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BOf6Abgl.js";import"./tooltip-BUFf0zum.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Do4HHi6x.js";import"./ReactStore-DX-rIyff.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DdtDrN12.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./useRenderElement-BjAF7kKr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-gU0P9MXS.js";import"./with-selector-Cb6pDRVW.js";import"./FloatingRootStore-CIRtJOE6.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./useAnimationFrame-DAbDC2qy.js";import"./useOnMount-DUvEehdB.js";import"./useTimeout-Bq7S0BSF.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./store-DT3L07VD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C57qdzJ0.js";import"./useBaseUiId-C6fi_R8g.js";import"./safePolygon-C6rZsu54.js";import"./useFocus-D-7JQO1z.js";import"./usePopupHandleStore-CjSL4uXt.js";import"./FloatingPortalLite-DV4T0m8R.js";import"./usePositioner-DhY7l7ph.js";import"./DirectionContext-4ufRm6LT.js";import"./useRender-Bdl8YDFg.js";import"./separator-B7hJFB3s.js";import"./Separator-IhIvOUAC.js";import"./button-C4MLAymb.js";import"./indicator-CuT3fS5M.js";import"./Button-Df_CX3gp.js";import"./useButton-BstOWMYH.js";import"./loader-circle-CAhwvBXE.js";import"./createLucideIcon-DuD5w5Tt.js";import"./plus-B8hRGNII.js";import"./search-DR2bQqqs.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
