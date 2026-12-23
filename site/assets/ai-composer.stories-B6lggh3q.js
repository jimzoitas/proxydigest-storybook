import{j as e,r as m}from"./iframe-Dp9CunYc.js";import{A as v,a as B,b as C}from"./ai-composer-CfyMOmGC.js";import{P as R,a as E,b as k}from"./prompt-input-CafUjYqW.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CKlU05zw.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CrshvOzN.js";import"./loader-circle-DHVtqhpk.js";import"./createLucideIcon-DU9i4hvi.js";import"./sparkle-CZo3AgRa.js";import"./plus-C14hpwmK.js";import"./sparkles-BOr_EnQn.js";import"./indicator-DfmaPyC-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Bn8Tvfyn.js";import"./useButton-BaklwHI2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./useRenderElement-BMQS2B-O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./square-BIedqiI6.js";import"./arrow-up-CWg_22oU.js";import"./select-Ckz47L-y.js";/* empty css                    */import"./chevron-down-ZkBR3vRr.js";import"./floating-BNEmHnI0.js";import"./check-DHNDAnMD.js";import"./icon-Bwsbg0CO.js";import"./SelectSeparator-DGF6dK7q.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Do4LFKwr.js";import"./reason-parts-DBE8CJDB.js";import"./FloatingRootStore-BCaye518.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useOnMount-CfUXkhXA.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BqCUYbdN.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLbvVs2C.js";import"./with-selector-B96TrdsV.js";import"./useTimeout-CmSkCxUl.js";import"./useTransitionStatus-DqvTOJn5.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DTC6qiWK.js";import"./useValueAsRef-CGJqoy0V.js";import"./useSetFieldFocused-BKaLimBJ.js";import"./useBaseUiId-DVRZtKqT.js";import"./getPseudoElementBounds-DXhufggt.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Ue9AWlmU.js";import"./useOpenInteractionType-4VeHqc5Z.js";import"./useTypeahead-DNuW1iff.js";import"./inertValue-DmSPlSIX.js";import"./CompositeList-DtOTbQgy.js";import"./useCompositeListItem-C9rKeyov.js";import"./usePositioner-gE9mUoWB.js";import"./DirectionContext-BwWkOPBU.js";import"./useAnchoredPopupScrollLock-CyA_i-iN.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CLb7Wl5a.js";import"./composite-DrRmP47D.js";import"./CSPContext-C8FE3V6S.js";import"./text-BAjiYMjt.js";import"./tooltip-BQc4FxqC.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DSr-y5Sr.js";import"./store-CdYxoY1W.js";import"./safePolygon-tihxrnEv.js";import"./useFocus-BA4Wv5H9.js";import"./usePopupHandleStore-C1_iQK-d.js";import"./FloatingPortalLite-DWEGh3O_.js";import"./useRender-Cukr7Sc1.js";import"./paperclip-CfDMLaSX.js";import"./book-open-a1nuSFHM.js";import"./book-CJRi82F4.js";import"./textarea-BnTW_Ppo.js";import"./menu-parts-DBWDsZDR.js";import"./chevron-right-BL7Mw1Z8.js";import"./circle-Ba2JC12j.js";import"./MenuSubmenuTrigger-B76AKyYr.js";import"./useTriggerSwitchTransition-BSakd58q.js";import"./getHighlightReason-C1UBmMaJ.js";import"./Separator-CAZzBe2v.js";import"./input-BY0pYjyM.js";import"./Input-BCbxXYw-.js";import"./MenuList-DgpKt_nZ.js";import"./CompositeItem-CtWAyGIy.js";import"./useCompositeItem-YWDZImG9.js";import"./useTriggerFocusGuards-mPxyUTgm.js";import"./filter-ChYWPP7G.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DtPWzlXW.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};
