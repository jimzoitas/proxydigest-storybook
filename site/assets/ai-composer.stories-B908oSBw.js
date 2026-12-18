import{j as e,r as m}from"./iframe-CXnYhzz-.js";import{A as v,a as B,b as C}from"./ai-composer-DiqoRP9w.js";import{P as R,a as E,b as k}from"./prompt-input-DXs4FnCy.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DH59QrSE.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DIU3OgRF.js";import"./indicator-D01s3pMr.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BPKTD9U8.js";import"./useButton-BkTd7prG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C2zTAI1Z.js";import"./useRenderElement-Dr5eVdm1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CszkR77U.js";import"./createLucideIcon-DlduBTWi.js";import"./square-Dt54SO21.js";import"./arrow-up-W90YCe6E.js";import"./select-BbcXgx5-.js";/* empty css                    */import"./chevron-down-DZ1QHSZa.js";import"./floating-BNEmHnI0.js";import"./check-C49iJ12K.js";import"./icon-CtB41qLd.js";import"./SelectSeparator-uHQbZuTb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-VStC1kxk.js";import"./reason-parts-DeAuPcXp.js";import"./FloatingRootStore-DIRl0Hfn.js";import"./useOpenChangeComplete-S_M_kr6C.js";import"./index-CucM2qYI.js";import"./index-YuZ1QWHi.js";import"./useAnimationFrame-C65UwOjl.js";import"./useOnMount-ChrU6pbd.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Lb_2LgTF.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BZQocEW7.js";import"./with-selector-DND4qNyM.js";import"./useTimeout-Cm_JTzde.js";import"./useTransitionStatus-DCO4wjXq.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DjtWN8Nt.js";import"./useValueAsRef-CTPp68Ji.js";import"./useSetFieldFocused-DJKg8fH-.js";import"./useBaseUiId-CwdNTltm.js";import"./getPseudoElementBounds-DahvqH87.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Cx0bcIEQ.js";import"./useOpenInteractionType-srpQxkY6.js";import"./useTypeahead-Dfw3F2ei.js";import"./inertValue-y9d9UcLJ.js";import"./CompositeList-D6Pga0ls.js";import"./useCompositeListItem-BZWEvmZg.js";import"./usePositioner-CiZw8Cca.js";import"./DirectionContext-BmDSbdTo.js";import"./useAnchoredPopupScrollLock-DeKl3dJ3.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DUUBlrte.js";import"./composite-DrRmP47D.js";import"./CSPContext-DOwkrrZA.js";import"./sparkles-9E-1at7V.js";import"./text-BcVmTsjg.js";import"./tooltip-BGb-J5E5.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DfCIxUwc.js";import"./store-Di4aUFHs.js";import"./safePolygon-D4xhceQI.js";import"./useFocus-C8WyOw4Q.js";import"./usePopupHandleStore-gpmOtGW4.js";import"./FloatingPortalLite-DJDfzpSJ.js";import"./useRender-C2galfSA.js";import"./paperclip-Djwg3f9C.js";import"./plus-Cg-VebMT.js";import"./book-open-DzJPgU2R.js";import"./book-C4nQD1x3.js";import"./textarea-BtshpRIe.js";import"./menu-parts-B0GV11mT.js";import"./chevron-right-rYT7hZw7.js";import"./circle-Hphk7JNt.js";import"./MenuSubmenuTrigger-CBdq-aUk.js";import"./useTriggerSwitchTransition-BLmzNrKC.js";import"./getHighlightReason-_vFY2NSZ.js";import"./Separator-DibYdDHy.js";import"./input-CgE0Os0Z.js";import"./Input-DjezLZF-.js";import"./MenuList-cSD_pjTW.js";import"./CompositeItem-CEvAK5lr.js";import"./useCompositeItem-B3xc_hra.js";import"./useTriggerFocusGuards-jRsG18VH.js";import"./filter-D51ZVN9R.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BJ4TpZfW.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
