import{j as e,r as m}from"./iframe-jAnSH5Tf.js";import{A as v,a as B,b as C}from"./ai-composer-BJonVQqT.js";import{P as R,a as E,b as k}from"./prompt-input-BkiQhlBB.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-D2kj_V7H.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CMR99f-2.js";import"./loader-circle-6XmhMPw4.js";import"./createLucideIcon-CJq1-JxC.js";import"./sparkle-KVzYPhxT.js";import"./plus-CMsc90Db.js";import"./sparkles-BwXV7gSR.js";import"./indicator-CgfSfDIM.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-KLXCKG0O.js";import"./useButton-Dtjz8CUJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./useRenderElement-C_ZqbgEi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./square-CcTBNXG2.js";import"./arrow-up-sYUB8X7n.js";import"./select-BoYjQ-Nn.js";/* empty css                    */import"./chevron-down-DT0_D9OO.js";import"./floating-BNEmHnI0.js";import"./check-CvPAwSJL.js";import"./icon-GHYuI6Ks.js";import"./SelectSeparator-DthIpYMn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BRlA_M2F.js";import"./reason-parts-CvzF1FHO.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./useOnMount-CaB9gnqT.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DustbCZU.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./useTimeout-DVg2hEoH.js";import"./useTransitionStatus-DT9pWVUa.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BCJz8S52.js";import"./useValueAsRef-CcYcPtl7.js";import"./useSetFieldFocused-CgFMXiVt.js";import"./useBaseUiId-DYYp32w2.js";import"./getPseudoElementBounds-DQ2WBm4_.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BYPq1spK.js";import"./useOpenInteractionType-DmKt18za.js";import"./useTypeahead-BVmHkhFK.js";import"./inertValue-GhasL7wX.js";import"./CompositeList-9_kypjgP.js";import"./useCompositeListItem-Cm9nMv8A.js";import"./usePositioner-BhgEs9Ja.js";import"./DirectionContext-BEZZvgrA.js";import"./useAnchoredPopupScrollLock-De_kNnqH.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DhkOXRoz.js";import"./composite-DrRmP47D.js";import"./CSPContext-BYgdIDRe.js";import"./text-lrKgaEzz.js";import"./tooltip-EXJ4KwX1.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CwODjWWy.js";import"./store-BVcPV4cH.js";import"./safePolygon-Dy1I0ZPv.js";import"./useFocus-DZ0-eU7q.js";import"./usePopupHandleStore-BBsnSqf6.js";import"./FloatingPortalLite-DF3YPkwh.js";import"./useRender-CqsDVz2V.js";import"./paperclip-CAu5n0Tq.js";import"./book-open-CVq1V5Gh.js";import"./book-CySAYNTB.js";import"./textarea-cUn28P3h.js";import"./menu-parts-Cwrx2E89.js";import"./chevron-right-BVvJdZOs.js";import"./circle-xU6GCKX6.js";import"./MenuSubmenuTrigger-fIcK_CGg.js";import"./useTriggerSwitchTransition-m8K7t8Wt.js";import"./getHighlightReason-D-J6iSbh.js";import"./Separator--OGmK9qz.js";import"./input-BxrgmV5f.js";import"./Input-kKMXNKGc.js";import"./MenuList-aa5ScEvu.js";import"./CompositeItem-Cv5ZlRZO.js";import"./useCompositeItem-BZCVr6gI.js";import"./useTriggerFocusGuards-D_eWzE8U.js";import"./filter-OS5YF77x.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BrTCDMfb.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
