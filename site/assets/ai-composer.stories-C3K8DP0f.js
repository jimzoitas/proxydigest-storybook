import{j as e,r as m}from"./iframe-D6pewhp1.js";import{A as v,a as B,b as C}from"./ai-composer-D6MsoF2k.js";import{P as R,a as E,b as k}from"./prompt-input-DgIoRSVG.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DTDKhD5I.js";import"./preload-helper-PPVm8Dsz.js";import"./button-2-iIuXNP.js";import"./indicator-BbVSYWf9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-GXEbivW2.js";import"./useButton-BSnY28uM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dfv8Abo3.js";import"./useRenderElement-BOkd_san.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BfTKLjxN.js";import"./createLucideIcon-BLzo1Hym.js";import"./square--fhkHPm_.js";import"./arrow-up-CAspfKMs.js";import"./select-DA8ebsy4.js";/* empty css                    */import"./chevron-down-Da0h6baC.js";import"./floating-BNEmHnI0.js";import"./check-BUPkCWjp.js";import"./icon-RZpZkb49.js";import"./SelectSeparator-CrB6f52o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Brg1LtqA.js";import"./reason-parts-NMiWu9N9.js";import"./FloatingRootStore-By8YKxzb.js";import"./useOpenChangeComplete-CgIEjE1p.js";import"./index-XmN2S7Aq.js";import"./index-CPaHu1Xz.js";import"./useAnimationFrame-CMkhCmMp.js";import"./useOnMount-BInOW9NF.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Brbf8ahD.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DW3NF5eN.js";import"./with-selector-F1YhlwaN.js";import"./useTimeout-BxmVOsqb.js";import"./useTransitionStatus-BXGxE9SN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BTknb7xz.js";import"./useValueAsRef-CB4powU5.js";import"./useSetFieldFocused-DPBVORiL.js";import"./useBaseUiId-_w7Gpp03.js";import"./getPseudoElementBounds-8_yzBDot.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-ByDUdxQu.js";import"./useOpenInteractionType-XK8dIsPW.js";import"./useTypeahead-CHPJzNv0.js";import"./inertValue-Bss01lMJ.js";import"./CompositeList-D5-uJeQ0.js";import"./useCompositeListItem-B5CFc4jo.js";import"./usePositioner-hKZDf_Ls.js";import"./DirectionContext-Cbu1m0pI.js";import"./useAnchoredPopupScrollLock-DEfo1hhc.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-fYNzCl9M.js";import"./composite-DrRmP47D.js";import"./CSPContext-J5M3bh9R.js";import"./sparkles-B9cqq_4p.js";import"./text-kYuaKKTq.js";import"./tooltip-BeBGnIKH.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BamBbYmo.js";import"./store-DjIEf7AY.js";import"./safePolygon-BIgiCGOM.js";import"./useFocus-BE8R3xCB.js";import"./usePopupHandleStore-vi-6DTNz.js";import"./FloatingPortalLite-BY55FVfk.js";import"./useRender-DXh4KptO.js";import"./paperclip-CHh2wBdA.js";import"./plus-BZYwOKsF.js";import"./book-open-rdtTBAnO.js";import"./book-BG7wEO9O.js";import"./textarea-BB4kufZq.js";import"./menu-parts-D2oy4zyX.js";import"./chevron-right-BTcumF5z.js";import"./circle-DkyqjPZu.js";import"./MenuSubmenuTrigger-Bq6izpPU.js";import"./useTriggerSwitchTransition-B4VK6gB-.js";import"./getHighlightReason-6tP1_U6w.js";import"./Separator-DHNYiC-9.js";import"./input-xBoX_hLr.js";import"./Input-DO3lAd0m.js";import"./MenuList-D9endsBc.js";import"./CompositeItem-B3OVUDFY.js";import"./useCompositeItem-BTPb8Bq9.js";import"./useTriggerFocusGuards-D41pQAWy.js";import"./filter-DTobm6t_.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-OK0Cg5FV.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
