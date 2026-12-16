import{j as e,r as m}from"./iframe-D8S5MNdX.js";import{A as v,a as B,b as C}from"./ai-composer-DWMB7eol.js";import{P as R,a as E,b as k}from"./prompt-input-CiPPlZfR.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DCMETlux.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DexNbdCS.js";import"./indicator-B4Lb_a_f.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DusACOk4.js";import"./useButton-7e9uAYrm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-RMdjXVwl.js";import"./useRenderElement-COzqWbNh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BliaaO8B.js";import"./createLucideIcon-oeGwHsPO.js";import"./square-d6nuJvgM.js";import"./arrow-up-BGRWdTHt.js";import"./select-DAE8nrNv.js";/* empty css                    */import"./chevron-down-CdAELv-v.js";import"./floating-BNEmHnI0.js";import"./check-BZWUpiSR.js";import"./icon-BVb5n5gB.js";import"./SelectSeparator-IhnecPut.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DKd4ZnJP.js";import"./reason-parts--gFok32Y.js";import"./FloatingRootStore-DhPh9M3j.js";import"./useOpenChangeComplete-BzubxjV0.js";import"./index-Dlpd8YPf.js";import"./index-C_FVbYJJ.js";import"./useAnimationFrame-BnvT0hf7.js";import"./useOnMount-CT5XZGJl.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-khkqT1_0.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cufv4lSD.js";import"./with-selector-COhsLUIH.js";import"./useTimeout-DlcYvJKd.js";import"./useTransitionStatus-C27r3pOF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DhXX2jOB.js";import"./useValueAsRef-CiANEltO.js";import"./useSetFieldFocused-B97VHa9N.js";import"./useBaseUiId-ClZODKae.js";import"./getPseudoElementBounds-BJCMq_zb.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BEnagsRd.js";import"./useOpenInteractionType-Bp-pZyD6.js";import"./useTypeahead-DjRDlqwr.js";import"./inertValue-VfIKDnyX.js";import"./CompositeList-Bj2ds5jv.js";import"./useCompositeListItem-CeoZbpVz.js";import"./usePositioner-BRiQex0C.js";import"./DirectionContext-Cqj0TBgg.js";import"./useAnchoredPopupScrollLock-B_ncxVpG.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-C_FxD68v.js";import"./composite-DrRmP47D.js";import"./CSPContext-BG-bV03x.js";import"./sparkles-DIAMeRY4.js";import"./text-BVSQiJMg.js";import"./tooltip-TRN6Zr5A.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-gV9zAD1Y.js";import"./store-ZeiAhOKC.js";import"./safePolygon-DTFqDnNE.js";import"./useFocus-Dy4LHD6z.js";import"./usePopupHandleStore-DgSMiFui.js";import"./FloatingPortalLite-Bqq6kgSr.js";import"./useRender-X-hlYvqE.js";import"./paperclip-BwkaETkF.js";import"./plus-DGM8PKM4.js";import"./book-open-DZSda1bv.js";import"./book-Bd9HWE15.js";import"./textarea-BXOx8SKa.js";import"./menu-parts-BXit0urP.js";import"./chevron-right-CcKJ5WdL.js";import"./circle-BEXQlnU8.js";import"./MenuSubmenuTrigger-C4UUvbLM.js";import"./useTriggerSwitchTransition-DbVFltE3.js";import"./getHighlightReason-HR1SA1dr.js";import"./Separator-CpHfXucu.js";import"./input-CRTl1Zg8.js";import"./Input-DtsmlS6t.js";import"./MenuList-D_DO-zV6.js";import"./CompositeItem-Dhd1J9kX.js";import"./useCompositeItem-CP6JJ-qY.js";import"./useTriggerFocusGuards-DEPTz5O0.js";import"./filter-Cspphxp5.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-C9jA5UvY.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
