import{j as e,r as m}from"./iframe-Blf-cEp-.js";import{A as v,a as B,b as C}from"./ai-composer-i8ctFIV6.js";import{P as R,a as E,b as k}from"./prompt-input-CKxxRw9W.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DScGMaYJ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B_iYCy2Y.js";import"./indicator-CchtkN1i.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DXZzjlQI.js";import"./useButton-CCJSIU5B.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./useRenderElement-CQd3PZbv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Ci7V4FIY.js";import"./createLucideIcon-5dgP6OuR.js";import"./square-BMkb9PSO.js";import"./arrow-up-Cv5IAJHg.js";import"./select-D7qUdr5u.js";/* empty css                    */import"./chevron-down-Bl60HOGg.js";import"./floating-BNEmHnI0.js";import"./check-Cy6XBxTh.js";import"./icon-045a-SH3.js";import"./SelectSeparator-ClSnuML8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DVGKWktr.js";import"./reason-parts-CR61N-gO.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useOnMount-C5xyuiY5.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-XSHAMq9d.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./useTimeout-Cwm6XW9G.js";import"./useTransitionStatus-AkBvtA2m.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-gU60HVvW.js";import"./useValueAsRef-DJk93XNf.js";import"./useSetFieldFocused-CX-2MhhT.js";import"./useBaseUiId-BaWnTrzW.js";import"./getPseudoElementBounds-Cgmf97mS.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C1qhQNW9.js";import"./useOpenInteractionType-NQ3p7KY2.js";import"./useTypeahead-DVSReKUj.js";import"./inertValue-Su958yIv.js";import"./CompositeList-qLvBxTxf.js";import"./useCompositeListItem-ClDIF2rf.js";import"./usePositioner-Bqo68RpP.js";import"./DirectionContext-Cncw-KbL.js";import"./useAnchoredPopupScrollLock-8TlPz8WF.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CHRtuMWW.js";import"./composite-DrRmP47D.js";import"./CSPContext-DFJpMVD5.js";import"./sparkles-CJQNXpR5.js";import"./text-BNaRaOoz.js";import"./tooltip-CaLUEuA3.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-Cw0V9ocF.js";import"./store-ugduJlKs.js";import"./safePolygon-3YVxjLYD.js";import"./useFocus-BcXkcGc8.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./FloatingPortalLite-CxqWKoHH.js";import"./useRender-CE8ZORXh.js";import"./paperclip-J41n8egV.js";import"./plus-DPtLSJIv.js";import"./book-open--V0p0Oz3.js";import"./book-CJ6xnclg.js";import"./textarea-oGVk__V7.js";import"./menu-parts-DDtZ1B2e.js";import"./chevron-right-B8e3VT_E.js";import"./circle-CZgXXxiy.js";import"./MenuSubmenuTrigger-CXqEXY8t.js";import"./useTriggerSwitchTransition-C1og-MK0.js";import"./getHighlightReason-DK4p1_oJ.js";import"./Separator-B0Yvc9Y0.js";import"./input-62gGmizs.js";import"./Input-DfglQDkR.js";import"./MenuList-BVOvY8bw.js";import"./CompositeItem-pAx-B0T6.js";import"./useCompositeItem-DKPhjigw.js";import"./useTriggerFocusGuards-S1FbjzzD.js";import"./filter-DWjErdim.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DmWblw_h.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
