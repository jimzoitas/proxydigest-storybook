import{R as p}from"./RecipeAgentLanding-Bn1_Onxq.js";import"./iframe-DZlfZxgh.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-Cx5iQgmp.js";import"./landing-layout-Cg_uV9I1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-a0GiLEpS.js";import"./tooltip-DKq6Z9T2.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BZzOQAt-.js";import"./ReactStore-CXBogrOo.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-QSjOkyVD.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./useRenderElement-BatM94ws.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./FloatingRootStore-l7P0TtTF.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useOnMount-1wlILWuH.js";import"./useTimeout-BZrRLMR1.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./store-CLV0Y5XP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D5ESP1Wr.js";import"./useBaseUiId-CWs3DqZB.js";import"./safePolygon-CgSLW6QN.js";import"./useFocus-B3Lu5daF.js";import"./usePopupHandleStore-CBnUUYIH.js";import"./FloatingPortalLite-Dt1FY6Jm.js";import"./usePositioner-zYdhqnYo.js";import"./DirectionContext-DfkWVFdp.js";import"./useRender-BCDGkYrN.js";import"./separator-jE2Qt3Wi.js";import"./Separator-DLfGKrty.js";import"./button-DwgGyBUa.js";import"./indicator-BXfP81QG.js";import"./Button-_KlEvkjk.js";import"./useButton-0adXIdgO.js";import"./loader-circle-Dooa_KMi.js";import"./createLucideIcon-DvlpatdI.js";import"./plus-CjEzilmI.js";import"./search-B9cHX9tr.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,mt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
