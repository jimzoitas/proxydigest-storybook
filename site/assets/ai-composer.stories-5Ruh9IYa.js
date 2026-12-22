import{j as e,r as m}from"./iframe-6aJQYJQo.js";import{A as v,a as B,b as C}from"./ai-composer-CxEOYlcE.js";import{P as R,a as E,b as k}from"./prompt-input-dITRxO01.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CYU0mApJ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DIdpN5fO.js";import"./loader-circle-NgcDMdpu.js";import"./createLucideIcon-CQ1q-0TN.js";import"./sparkle-D8dY90IB.js";import"./plus-4yIFRcFb.js";import"./sparkles-BVASqPKL.js";import"./indicator-DU8-EcZ9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-B2yQw94D.js";import"./useButton-Bmx4PVjf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./useRenderElement-D7et4dL4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./square-B9FmreuC.js";import"./arrow-up-C7D-aPLC.js";import"./select-CfgDBoJd.js";/* empty css                    */import"./chevron-down-Bmto9riO.js";import"./floating-BNEmHnI0.js";import"./check-DME-va1N.js";import"./icon-DDoeqcVv.js";import"./SelectSeparator-BEVxznjZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-y2tFSbRl.js";import"./reason-parts-BhGAxPkM.js";import"./FloatingRootStore-si7KNqLd.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./useAnimationFrame-irYD2pR_.js";import"./useOnMount-DDC98N_5.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-B2UhPhl0.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DZENkl8T.js";import"./with-selector-BBzbTPyh.js";import"./useTimeout-B5lX-Yg8.js";import"./useTransitionStatus-jtUCUGUd.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C0eeEUcc.js";import"./useValueAsRef-DDHfkRFG.js";import"./useSetFieldFocused-CMJhTheE.js";import"./useBaseUiId-DPksKcA3.js";import"./getPseudoElementBounds-vIy0OGGm.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DHlkswCE.js";import"./useOpenInteractionType-CO5m0zza.js";import"./useTypeahead-CFc1GX20.js";import"./inertValue-DqTmWVuO.js";import"./CompositeList-BlohWO_d.js";import"./useCompositeListItem-BiOEV5D9.js";import"./usePositioner-BjDsCLNo.js";import"./DirectionContext-Dc_f6m_M.js";import"./useAnchoredPopupScrollLock-DrWMgmnv.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-D7b2Td1H.js";import"./composite-DrRmP47D.js";import"./CSPContext-BrXIhmQS.js";import"./text-BW9qojpI.js";import"./tooltip-DKI7ZNxy.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-B1V-ZB4z.js";import"./store-Cx75Au8_.js";import"./safePolygon-DQXZAMnf.js";import"./useFocus-BCGfL4dg.js";import"./usePopupHandleStore-BOLiAcdV.js";import"./FloatingPortalLite-BBW5V3zU.js";import"./useRender-DliBtbqm.js";import"./paperclip-CJZ9S-c0.js";import"./book-open-Ba4EXbX7.js";import"./book-CRUcFAD8.js";import"./textarea-DAjz1aqL.js";import"./menu-parts-aL31lQUr.js";import"./chevron-right-nokTLEE3.js";import"./circle-CiFf-r0H.js";import"./MenuSubmenuTrigger-C5VIOKs_.js";import"./useTriggerSwitchTransition-tphvh3BZ.js";import"./getHighlightReason-D55whMeP.js";import"./Separator-DObCQSo_.js";import"./input-BDJRQqx-.js";import"./Input-DKyjsUJH.js";import"./MenuList-DKhMNYVx.js";import"./CompositeItem-JLSpRYKE.js";import"./useCompositeItem-BbCT3fjZ.js";import"./useTriggerFocusGuards-ChZSF4DZ.js";import"./filter-But73EYe.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BCptR2WE.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
