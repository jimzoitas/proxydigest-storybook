import{j as e,r as m}from"./iframe-jv1RVk8K.js";import{A as v,a as B,b as C}from"./ai-composer-WlX5gn1C.js";import{P as R,a as E,b as k}from"./prompt-input-DB0rhcCq.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BMB70tad.js";import"./preload-helper-PPVm8Dsz.js";import"./button-YGXBOtpO.js";import"./indicator-D7khsgRy.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DsHkbG0m.js";import"./useButton-BTNRpA-9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useRenderElement-DVMNZezY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-TNogmc9r.js";import"./createLucideIcon-SHkVSDFP.js";import"./square-Qbdyaae5.js";import"./arrow-up-dmeadDdU.js";import"./select-SpEt50KR.js";/* empty css                    */import"./chevron-down-DEK6m2aj.js";import"./floating-BNEmHnI0.js";import"./check-Coq1AgQ1.js";import"./icon-1M9FgNp-.js";import"./SelectSeparator-DLjNSNpq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CODxHjeZ.js";import"./reason-parts-gfPtZQHB.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./useAnimationFrame-B5nNrgfE.js";import"./useOnMount-DjQ6ytR7.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ByQkorxl.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./useTimeout-Bymt7yvz.js";import"./useTransitionStatus-D1cWgm0N.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C8426euX.js";import"./useValueAsRef-CviKAiOV.js";import"./useSetFieldFocused-Dcdg1QqN.js";import"./useBaseUiId-CqqwLf6j.js";import"./getPseudoElementBounds-4svv4H6M.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B7EjYNKX.js";import"./useOpenInteractionType-BZEHztFK.js";import"./useTypeahead-C04gqIzQ.js";import"./inertValue-Bs6y77Op.js";import"./CompositeList-RZDLmW8H.js";import"./useCompositeListItem-BEaXB2um.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";import"./useAnchoredPopupScrollLock-CV6Wp38e.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-g9EfOMnT.js";import"./composite-DrRmP47D.js";import"./CSPContext-B010pBbu.js";import"./sparkles-DlE8r566.js";import"./text-Cm8KC0fe.js";import"./tooltip-5U1JUXwA.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BhbiXCNk.js";import"./store-BLT_I0fS.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./useRender-C0cG7R_9.js";import"./paperclip-DEl_dDSF.js";import"./plus-D9Q9iu4p.js";import"./book-open-BF6AwFC3.js";import"./book-CrSyAxkM.js";import"./textarea-lOkmP5Sg.js";import"./menu-parts-DcwFGYrX.js";import"./chevron-right-BfDYOuJj.js";import"./circle-4OL69cT6.js";import"./MenuSubmenuTrigger-DPR-IBFC.js";import"./useTriggerSwitchTransition-Cj2VUIbn.js";import"./getHighlightReason-Do7SvEkV.js";import"./Separator-C9MTY3Im.js";import"./input-HvKCEPGZ.js";import"./Input-ByVQwMnX.js";import"./MenuList-D2vSZdHR.js";import"./CompositeItem-QiPM2Vu9.js";import"./useCompositeItem-BraL4gyK.js";import"./useTriggerFocusGuards-BtxW71lH.js";import"./filter-_gwADaSH.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DReWonHc.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
