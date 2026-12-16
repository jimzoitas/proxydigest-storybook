import{R as p}from"./RecipeAgentLanding-DhIY7qQb.js";import"./iframe-DB1jACKI.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CZ4MdD_0.js";import"./landing-layout-BcTQN0gT.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-LkfwDYRc.js";import"./tooltip-DBtEDvbr.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DC4UeEgD.js";import"./ReactStore-DTIa0gq2.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BbrdaB8F.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./useRenderElement-DV94N1za.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./useAnimationFrame-B6p2IlV2.js";import"./useOnMount-DIdLK7j7.js";import"./useTimeout-DjbdSKQy.js";import"./useTransitionStatus-6_pzLKnk.js";import"./store-Ba86JWYk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D4Drpnuv.js";import"./useBaseUiId-BW76iwe0.js";import"./safePolygon-DhY_Tslt.js";import"./useFocus-Da26qj62.js";import"./usePopupHandleStore-CtSwnvcY.js";import"./FloatingPortalLite-Do-gFEHF.js";import"./usePositioner-DcLHBHIU.js";import"./DirectionContext-DcGCmC4x.js";import"./useRender-GUUkZQ3s.js";import"./separator-wwVINizk.js";import"./Separator-C2ytxInp.js";import"./button-CWRlZ8wA.js";import"./indicator-DF-eo62J.js";import"./Button-3RtCF4GW.js";import"./useButton-C2xU1xaP.js";import"./loader-circle-Oj-lvnsK.js";import"./createLucideIcon-BELevFOz.js";import"./plus-Cig7z4CD.js";import"./search-EQjAGBLh.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
