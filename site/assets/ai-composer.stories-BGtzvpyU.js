import{j as e,r as m}from"./iframe-e4GkndCw.js";import{A as v,a as B,b as C}from"./ai-composer-Bv3HoPpx.js";import{P as R,a as E,b as k}from"./prompt-input-Cpr4v0QT.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CkeVhLI2.js";import"./preload-helper-PPVm8Dsz.js";import"./button-rN-B7r-i.js";import"./indicator-Cv8H8uuS.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Caiqi9EH.js";import"./useButton-Cu4NxQw5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-eQlzcyxz.js";import"./useRenderElement-CIorEerc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DKYHTCU-.js";import"./createLucideIcon-Zgh6Z72Q.js";import"./square-ivZXFueA.js";import"./arrow-up-eEHFPkqs.js";import"./select-S7IfQF9S.js";/* empty css                    */import"./chevron-down-DKId3sxL.js";import"./floating-BNEmHnI0.js";import"./check--0k_saeu.js";import"./icon-BrtGjijC.js";import"./SelectSeparator-C9c2DcGp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DIXrbim8.js";import"./reason-parts-CdR_ojJS.js";import"./FloatingRootStore-BT8ANM8k.js";import"./useOpenChangeComplete-Dew7RMG-.js";import"./index-BrUW40lK.js";import"./index-y0pqZEJY.js";import"./useAnimationFrame-CcxU5xID.js";import"./useOnMount-B1gzZUP7.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CqRh0BzA.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-44864n22.js";import"./with-selector-DhD6NOJ8.js";import"./useTimeout-D1mTJjOu.js";import"./useTransitionStatus-ACFbRIoP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-0Olj_Yfb.js";import"./useValueAsRef-5aIXhhS9.js";import"./useSetFieldFocused-DbcHdtq0.js";import"./useBaseUiId-CL5lvkCs.js";import"./getPseudoElementBounds-BCwzD5ad.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-kH9dhgK5.js";import"./useOpenInteractionType-CmqERKIh.js";import"./useTypeahead-jrsWKUn4.js";import"./inertValue-BjTa_FpR.js";import"./CompositeList-CB1qCOGs.js";import"./useCompositeListItem-BCg0Z4Vw.js";import"./usePositioner-DhGL-nnj.js";import"./DirectionContext-BjWJHpT0.js";import"./useAnchoredPopupScrollLock-CULL6EoY.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Cvb1KjoM.js";import"./composite-DrRmP47D.js";import"./CSPContext-B47OFtia.js";import"./sparkles-fvhx7LUe.js";import"./text-D2EZfBDo.js";import"./tooltip-3mX56sGr.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DuF8dQDr.js";import"./store-BNKNej4X.js";import"./safePolygon-CLyXM2LM.js";import"./useFocus-Cpp3CRHv.js";import"./usePopupHandleStore-Og020DOz.js";import"./FloatingPortalLite-DnJhP3_o.js";import"./useRender-Dcr7145s.js";import"./paperclip-dSQ9GNvS.js";import"./plus-BHAc-Saa.js";import"./book-open-C6WmrMYc.js";import"./book-CUxtPwsC.js";import"./textarea-C3U8Ewci.js";import"./menu-parts-DQxN9Z_Q.js";import"./chevron-right-j_SJ2vCn.js";import"./circle-CzTrYC9V.js";import"./MenuSubmenuTrigger-joGA13px.js";import"./useTriggerSwitchTransition-DH04dQ7t.js";import"./getHighlightReason-DQ7edH31.js";import"./Separator-Bpn8Tjjk.js";import"./input-DCGjcQSb.js";import"./Input-B5TImH9f.js";import"./MenuList-BjjC7OtB.js";import"./CompositeItem-BJWGRzNn.js";import"./useCompositeItem-Dw3S5drQ.js";import"./useTriggerFocusGuards-UYIZoHsx.js";import"./filter-BbtVeZO6.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-uTlvWw7e.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
