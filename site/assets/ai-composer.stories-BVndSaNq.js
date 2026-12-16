import{j as e,r as m}from"./iframe-D1XMXMVg.js";import{A as v,a as B,b as C}from"./ai-composer-BEKoENW3.js";import{P as R,a as E,b as k}from"./prompt-input-R-oIripg.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-BQ8_UkMW.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CWs6OIsE.js";import"./indicator-CCp40pjA.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DnWkI3qD.js";import"./useButton-BeMChHjb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./useRenderElement-CzH-KrP4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-PjsXSpuq.js";import"./createLucideIcon-C-nU_vCi.js";import"./square-DxJpQCHM.js";import"./arrow-up-BXoEpy_M.js";import"./select-BWCVfsiP.js";/* empty css                    */import"./chevron-down-DIBg7XUh.js";import"./floating-BNEmHnI0.js";import"./check-CgYmc2N3.js";import"./icon-DgI1yc4n.js";import"./SelectSeparator-DvCdxABe.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CqIcP3j-.js";import"./reason-parts-D9EROIDD.js";import"./FloatingRootStore-DLqzrfba.js";import"./useOpenChangeComplete-D_avQWjo.js";import"./index-DAK15BAv.js";import"./index-Dgx1e_AB.js";import"./useAnimationFrame-R6obB7eH.js";import"./useOnMount-C9eVuHz_.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-jRRQ5eer.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIJpsEso.js";import"./with-selector-DnKtfJPV.js";import"./useTimeout-COq3hpn1.js";import"./useTransitionStatus-BGY2iiZ7.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cto9HiPD.js";import"./useValueAsRef-CqCOhiDR.js";import"./useSetFieldFocused-BFqP-FIh.js";import"./useBaseUiId-BDcu4irX.js";import"./getPseudoElementBounds-Dpwqcajg.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DFdzJ76l.js";import"./useOpenInteractionType-Cp8Vjric.js";import"./useTypeahead-C0ygxMTN.js";import"./inertValue-BQtA9PrR.js";import"./CompositeList-Dht8C_Na.js";import"./useCompositeListItem-C4nRMwV4.js";import"./usePositioner-Fs68_IoH.js";import"./DirectionContext-DPIK-gxx.js";import"./useAnchoredPopupScrollLock-BbVaQhoo.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-HJMCx8YT.js";import"./composite-DrRmP47D.js";import"./CSPContext-CouDNz3u.js";import"./sparkles-Ccywxav-.js";import"./text-DZYb6Slg.js";import"./tooltip-C98DpMoP.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BTRaANBh.js";import"./store-wdEjx9Hz.js";import"./safePolygon-CBUAyNpU.js";import"./useFocus-WlOstvRH.js";import"./usePopupHandleStore-CpN6HX14.js";import"./FloatingPortalLite-Dusu2bd0.js";import"./useRender-Dg6aJJUH.js";import"./paperclip-go0QVP3C.js";import"./plus-SAbz2cD4.js";import"./book-open-CruBkEuM.js";import"./book-Bdkt4VDE.js";import"./textarea-EiuGQi3F.js";import"./menu-parts-Byc_6Lp0.js";import"./chevron-right-B3uKdyE5.js";import"./circle-DkX40U84.js";import"./MenuSubmenuTrigger-WqsPY24Y.js";import"./useTriggerSwitchTransition-C8v3C1U1.js";import"./getHighlightReason-CYjfRCoA.js";import"./Separator-CL72-VEN.js";import"./input-BnHKEwDm.js";import"./Input-CI8reYkH.js";import"./MenuList-BgJbpX50.js";import"./CompositeItem-4N_L0XIx.js";import"./useCompositeItem-CkvN7hou.js";import"./useTriggerFocusGuards-BgVR1Wyg.js";import"./filter-BC741wCG.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DvLCBEmC.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
