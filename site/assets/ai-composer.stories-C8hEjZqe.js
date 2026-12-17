import{j as e,r as m}from"./iframe-CSwKCiWt.js";import{A as v,a as B,b as C}from"./ai-composer-lal00_E5.js";import{P as R,a as E,b as k}from"./prompt-input-CeCfYK8Y.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DC09AK5J.js";import"./preload-helper-PPVm8Dsz.js";import"./button-JELo70TJ.js";import"./indicator-CJ1-Ac1k.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DVwk6l0-.js";import"./useButton-Dt-HHOtk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./useRenderElement-kaOlvAuP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DsPy03Kv.js";import"./createLucideIcon-BZC9mEID.js";import"./square-C-U_E2-o.js";import"./arrow-up-BfGFd6PH.js";import"./select-BSUcnV1Z.js";/* empty css                    */import"./chevron-down-D9O_he5n.js";import"./floating-BNEmHnI0.js";import"./check-CycDgzMV.js";import"./icon-CpchCUtW.js";import"./SelectSeparator-cIBXcfAk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DwTYQVLA.js";import"./reason-parts-Bq_EJ1Po.js";import"./FloatingRootStore-DD-hDvLi.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./useAnimationFrame-B7hURQGq.js";import"./useOnMount-CcmD3yUM.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D0Jn7Jj9.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-zl6JG1AP.js";import"./with-selector-21yrGHp_.js";import"./useTimeout-BnTMAoa1.js";import"./useTransitionStatus-6lOLz1jz.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DEupQxzl.js";import"./useValueAsRef-DL5quo_L.js";import"./useSetFieldFocused-BuVgqLxM.js";import"./useBaseUiId-DqpV9yvE.js";import"./getPseudoElementBounds-DzcwRxHF.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CAb8i_Up.js";import"./useOpenInteractionType-Bkob4PZY.js";import"./useTypeahead-CSXYzyEr.js";import"./inertValue-DppvVQVl.js";import"./CompositeList-BVnyWW1g.js";import"./useCompositeListItem-BOwaGrVS.js";import"./usePositioner-BU9IMmTE.js";import"./DirectionContext-DQIb4_vh.js";import"./useAnchoredPopupScrollLock-BCKxW6Ur.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DKE3qUU1.js";import"./composite-DrRmP47D.js";import"./CSPContext-D44oO6Iw.js";import"./sparkles-vf9hsBJT.js";import"./text-B7xYSSvK.js";import"./tooltip-PNlyn2lv.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-Dz88gdsC.js";import"./store-B4TRBeOG.js";import"./safePolygon-Ce55h_tB.js";import"./useFocus-Ccisrb92.js";import"./usePopupHandleStore-DeBamNjF.js";import"./FloatingPortalLite-C9n4Y8ae.js";import"./useRender-s_W4wpPB.js";import"./paperclip-mAZxy_z9.js";import"./plus-DzQRCM7U.js";import"./book-open-Dy6a8Vfb.js";import"./book-BGTRhL4a.js";import"./textarea-DWTwa-gc.js";import"./menu-parts-C3zs-FMb.js";import"./chevron-right-BXDKEnGD.js";import"./circle-BDibHs9K.js";import"./MenuSubmenuTrigger-BHiUQ8P0.js";import"./useTriggerSwitchTransition-B14HcAuI.js";import"./getHighlightReason-VNTBf37T.js";import"./Separator-D7Z4G20z.js";import"./input-RzR-ksMC.js";import"./Input-Dxnc_yON.js";import"./MenuList-BPewtPJc.js";import"./CompositeItem-Cg-vKqYk.js";import"./useCompositeItem-CtTfvE4F.js";import"./useTriggerFocusGuards-BxE1dL5D.js";import"./filter-C_k1gXSh.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BYI8_m2h.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
