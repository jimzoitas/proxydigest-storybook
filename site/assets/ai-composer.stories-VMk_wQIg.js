import{j as e,r as m}from"./iframe-C9kyDLak.js";import{A as v,a as B,b as C}from"./ai-composer-NeGOy5Cb.js";import{P as R,a as E,b as k}from"./prompt-input-BBrkIdH7.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DsafiU8A.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dlpos9oy.js";import"./loader-circle-ujIf63bL.js";import"./createLucideIcon-BILgxSsM.js";import"./sparkle-BjUHW4nq.js";import"./plus-C1qyVaJp.js";import"./sparkles-Dx3Cp8Lm.js";import"./indicator-CPKlgGHk.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Cm3vApSL.js";import"./useButton-CxKxErws.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./useRenderElement-BV_AmwIZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./square--XyolLOi.js";import"./arrow-up-DmPN8Y5l.js";import"./select-D2bJv0Wv.js";/* empty css                    */import"./chevron-down-CJ6GU29a.js";import"./floating-BNEmHnI0.js";import"./check-DUQEEa3X.js";import"./icon-CedqC5X4.js";import"./SelectSeparator-DnGHljgW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-4rYNVjvd.js";import"./reason-parts-wLgSaeYG.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./useAnimationFrame-F7KqrRKg.js";import"./useOnMount-C6c1ulyM.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CelJSSQw.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./useTimeout-UlYdhenw.js";import"./useTransitionStatus-cpNJ4szW.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cz2-l14n.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./useSetFieldFocused-Cstv9Z8j.js";import"./useBaseUiId-8DMnT8Xl.js";import"./getPseudoElementBounds-BPRCkH4Q.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-SpsJ_4E-.js";import"./useOpenInteractionType-1l4PYFNY.js";import"./useTypeahead-D5qTUUb0.js";import"./inertValue-DU7XpTPs.js";import"./CompositeList-BHTb_unV.js";import"./useCompositeListItem-D9fwf8H6.js";import"./usePositioner-DjPWyEAe.js";import"./DirectionContext-DpBnrGfh.js";import"./useAnchoredPopupScrollLock-DyNFOU0x.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BoQ_ZN3e.js";import"./composite-DrRmP47D.js";import"./CSPContext-DFlQV_uz.js";import"./text-CfSya9Ly.js";import"./tooltip-Cott1CeS.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BLACu6P5.js";import"./store-B0yV-_UQ.js";import"./safePolygon-BM8XI0bK.js";import"./useFocus-5Jw0WjqY.js";import"./usePopupHandleStore-BGYINiFi.js";import"./FloatingPortalLite-BYNWCx72.js";import"./useRender-CmXNS3QQ.js";import"./paperclip-BhUsDNDm.js";import"./book-open-DFF10bdg.js";import"./book-C1aER4jf.js";import"./textarea-BtQHElMD.js";import"./menu-parts-Bm_nYYpg.js";import"./chevron-right-Df1xjLRg.js";import"./circle-BZmOcC7h.js";import"./MenuSubmenuTrigger-DSJz08HR.js";import"./useTriggerSwitchTransition-CaK9Bj1R.js";import"./getHighlightReason-3lsMh1nh.js";import"./Separator-BVSLNF4x.js";import"./input-CDHP1pL_.js";import"./Input-RqC7Veft.js";import"./MenuList-D3_k1fCS.js";import"./CompositeItem-DNVgdirJ.js";import"./useCompositeItem-CgaYpUeu.js";import"./useTriggerFocusGuards-Czh6Zh5T.js";import"./filter-Blq97NI0.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-B8F-V90A.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
