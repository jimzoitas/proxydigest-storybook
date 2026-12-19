import{j as e,r as m}from"./iframe-CF2z4Ws0.js";import{A as v,a as B,b as C}from"./ai-composer-DGllL3cv.js";import{P as R,a as E,b as k}from"./prompt-input-CprQc0sb.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BBRvaKT5.js";import"./preload-helper-PPVm8Dsz.js";import"./button-O-DCaYxd.js";import"./indicator-DQcszl5F.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BEr3LKH-.js";import"./useButton-Dm-T6542.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGVigsOD.js";import"./useRenderElement-BVlZt_kw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-3HMltRuU.js";import"./createLucideIcon-DYnutoXH.js";import"./square-rtr3135X.js";import"./arrow-up-CQnP5x-_.js";import"./select-D1zscko2.js";/* empty css                    */import"./chevron-down-MTVQdi5U.js";import"./floating-BNEmHnI0.js";import"./check--yL32eQp.js";import"./icon-CvRLF7Q5.js";import"./SelectSeparator-DHQb4GI4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-fNpAK-ib.js";import"./reason-parts-DpGyF_67.js";import"./FloatingRootStore-CVbGQO-X.js";import"./useOpenChangeComplete-B2xS3UzN.js";import"./index-Ph_atVTc.js";import"./index-a-DXLTaZ.js";import"./useAnimationFrame-L-HbKs6Q.js";import"./useOnMount-DfKOv3SJ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Diz_9EPI.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cjl83e0d.js";import"./with-selector-CWBhjIMH.js";import"./useTimeout-B77OUowz.js";import"./useTransitionStatus-dfgLb1Df.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B9LLP6Zh.js";import"./useValueAsRef-tnYAwnbP.js";import"./useSetFieldFocused-C4f9SbYg.js";import"./useBaseUiId-BkmxpZzc.js";import"./getPseudoElementBounds-vfopc-wu.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-A7HEWwG-.js";import"./useOpenInteractionType-Bmta83N9.js";import"./useTypeahead-BT3ipwcr.js";import"./inertValue-Dtvg3_Ul.js";import"./CompositeList-D1Vpa01x.js";import"./useCompositeListItem-CKQWPvhI.js";import"./usePositioner-BNhB3pWF.js";import"./DirectionContext-DnvoCqye.js";import"./useAnchoredPopupScrollLock-D9zgCeLg.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DuPvxjTZ.js";import"./composite-DrRmP47D.js";import"./CSPContext-tlsKh2bg.js";import"./sparkles-Bh8xk4WA.js";import"./text-DTPrcek4.js";import"./tooltip-Ccypcg_B.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CKyoN9BS.js";import"./store-DNZEgV7x.js";import"./safePolygon-CZmMmq8T.js";import"./useFocus-BjcPp8Oc.js";import"./usePopupHandleStore-DcLp69LB.js";import"./FloatingPortalLite-BrmeB071.js";import"./useRender-BOSIaLtl.js";import"./paperclip-Dn_Nha1H.js";import"./plus-BUX1tp8V.js";import"./book-open-C-nl2Uiq.js";import"./book-Ct8GPZuV.js";import"./textarea-_KtmxqAb.js";import"./menu-parts-caXC9j-d.js";import"./chevron-right-BYqFSMj-.js";import"./circle-BnQEKx7f.js";import"./MenuSubmenuTrigger-BaUAl3li.js";import"./useTriggerSwitchTransition-Ckm5AsIR.js";import"./getHighlightReason-DOyyEQAb.js";import"./Separator-CRqWwKkj.js";import"./input-BITbo8K3.js";import"./Input-BIUJ-kzY.js";import"./MenuList-Bh4acaWc.js";import"./CompositeItem-BHQhbFpe.js";import"./useCompositeItem-Cli1hXaG.js";import"./useTriggerFocusGuards-n5K5El6C.js";import"./filter-TSCtKGKU.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CJoIjfS7.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
