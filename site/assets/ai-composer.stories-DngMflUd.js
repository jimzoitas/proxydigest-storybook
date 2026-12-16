import{j as e,r as m}from"./iframe-Ya_vcUmk.js";import{A as v,a as B,b as C}from"./ai-composer-DxUS4olh.js";import{P as R,a as E,b as k}from"./prompt-input-CVwMaXlr.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DZl2e0br.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C4c3458H.js";import"./indicator-Dlcfi2fX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DtVf97-m.js";import"./useButton-Dv6u1Fp5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--R5XHbDZ.js";import"./useRenderElement-C-I9Z3tt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DgamICjz.js";import"./createLucideIcon-CWjHGvYt.js";import"./square-DREYQw2b.js";import"./arrow-up-DpJ_RMz8.js";import"./select-Vg-U-GGQ.js";/* empty css                    */import"./chevron-down-BYftz_Z2.js";import"./floating-BNEmHnI0.js";import"./check-BKUvds_7.js";import"./icon-hnJM7qyz.js";import"./SelectSeparator-CTf51WXq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DGG4zcHJ.js";import"./reason-parts-DOEiWc_O.js";import"./FloatingRootStore-Bas10pgL.js";import"./useOpenChangeComplete-D7RLND33.js";import"./index-DjOr2QdZ.js";import"./index-Dgvhklnp.js";import"./useAnimationFrame-ndeDWlh5.js";import"./useOnMount-UicvDORD.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BhpIo3Sj.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-N3Mmt8A9.js";import"./with-selector-msyGDUf0.js";import"./useTimeout-DM3I7ecW.js";import"./useTransitionStatus-DfuGUkj1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-gj7gPGmG.js";import"./useValueAsRef-DeD2djN5.js";import"./useSetFieldFocused-CYfzegrP.js";import"./useBaseUiId-DGLyPiXd.js";import"./getPseudoElementBounds-Dsfgr3Gs.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C7Se2VIl.js";import"./useOpenInteractionType-Dy7ksfAG.js";import"./useTypeahead-DHCcivNU.js";import"./inertValue-Di45DeCM.js";import"./CompositeList-DgrlcO6l.js";import"./useCompositeListItem-71jBQTDg.js";import"./usePositioner-xZvSqoj0.js";import"./DirectionContext-CPrT62Ys.js";import"./useAnchoredPopupScrollLock-_sfnpePu.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CtCiQsvF.js";import"./composite-DrRmP47D.js";import"./CSPContext-Vq9yr-N3.js";import"./sparkles-DFh1fJDh.js";import"./text-B1PeCJha.js";import"./tooltip-C52g_ILZ.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-MeZ-ae_L.js";import"./store-BC6xTmIc.js";import"./safePolygon-By6qnFDQ.js";import"./useFocus-BdDb0Cw5.js";import"./usePopupHandleStore-1-wFQ6yE.js";import"./FloatingPortalLite-D2Yr6Wnj.js";import"./useRender-C3DGzulm.js";import"./paperclip-gu7FVxDV.js";import"./plus-kMmCjp3l.js";import"./book-open-BX-ZYltM.js";import"./book-_DsdUSXH.js";import"./textarea-D8UkOF4Y.js";import"./menu-parts-ClULCZgY.js";import"./chevron-right-CPIRRa-1.js";import"./circle-CrWJkHjR.js";import"./MenuSubmenuTrigger-B0BJuimx.js";import"./useTriggerSwitchTransition-Cu68QrPu.js";import"./getHighlightReason-B9jpoepB.js";import"./Separator-CmTTpkHc.js";import"./input-Dv3hQoEG.js";import"./Input-Ch6pGh96.js";import"./MenuList-DyaaffbN.js";import"./CompositeItem-D9USyQVt.js";import"./useCompositeItem-Dx9gw4CE.js";import"./useTriggerFocusGuards-0eYP0kIL.js";import"./filter-DrajbU5_.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DwDkRcfM.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
