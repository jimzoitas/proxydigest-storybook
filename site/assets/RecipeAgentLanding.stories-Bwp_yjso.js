import{R as p}from"./RecipeAgentLanding-D7wXIb-j.js";import"./iframe-CWT8Fsp-.js";import"./preload-helper-PPVm8Dsz.js";import"./useTranslation-CnIGzZmF.js";import"./landing-layout-BGB3m3e1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BTcPux9v.js";import"./tooltip-BRUKxizW.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DUvlrGN9.js";import"./ReactStore-ynz4KxX4.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CWbMNCow.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./useRenderElement-C-4xE0Tj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIpmqs2k.js";import"./with-selector-BIjRgZQ-.js";import"./FloatingRootStore-gQjdyyuN.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./useAnimationFrame-DQkhMjpF.js";import"./useOnMount-4Fe3eXBu.js";import"./useTimeout-MgtvuwX8.js";import"./useTransitionStatus-BGHBi9tQ.js";import"./store-nevYmwNe.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DDcj5vKZ.js";import"./useBaseUiId-CO02bo3d.js";import"./safePolygon-FcpdVg_Z.js";import"./useFocus-CigDy9W_.js";import"./usePopupHandleStore-Cgamlkr_.js";import"./FloatingPortalLite-C_hCUef9.js";import"./usePositioner-B_5HIfZd.js";import"./DirectionContext-D4Bhp0so.js";import"./useRender-DtjCEldY.js";import"./separator-CQV1dvK7.js";import"./Separator-DGJkxH0q.js";import"./button-DcbccskM.js";import"./loader-circle-BiXCc7YT.js";import"./createLucideIcon-C4HzpD4h.js";import"./sparkle-hPgdf8hV.js";import"./plus-BI4D16u5.js";import"./sparkles-D3AuwJ8I.js";import"./indicator-BM4SJU2g.js";import"./Button-Br5MRwqy.js";import"./useButton-GmnsL-s4.js";import"./search-DYdXk0cQ.js";const{expect:e,fn:i,userEvent:n,within:m}=__STORYBOOK_MODULE_TEST__,lt={title:"Modules/AI Assistant/Recipe agent landing",component:p,parameters:{layout:"fullscreen"},args:{onCreate:i(),onModify:i()}},o={play:async({canvasElement:r,args:a})=>{const t=m(r);await e(t.getByRole("heading",{level:1})).toHaveTextContent("Welcome!"),await e(t.getByRole("heading",{level:1}).closest("[data-action-spacing=compact]")).not.toBeNull(),await e(t.queryByText(/early access/i)).toBeNull(),await n.click(t.getByRole("button",{name:"New recipe"})),await e(a.onCreate).toHaveBeenCalled(),await n.click(t.getByRole("button",{name:"Modify recipe"})),await e(a.onModify).toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const st=["FormulationAndAgentic"];export{o as FormulationAndAgentic,st as __namedExportsOrder,lt as default};
