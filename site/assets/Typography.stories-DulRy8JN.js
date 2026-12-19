import{j as v}from"./iframe-CF2z4Ws0.js";import{T as f}from"./Typography-DgB_evzi.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-BIwR1ifu.js";/* empty css                 */import"./overlay-anchored-CJs44GiG.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BrnL44dB.js";import"./useRender-BOSIaLtl.js";import"./useRenderElement-BVlZt_kw.js";import"./TooltipProvider-CKyoN9BS.js";import"./ReactStore-Diz_9EPI.js";import"./index-Ph_atVTc.js";import"./index-a-DXLTaZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DpGyF_67.js";import"./useIsoLayoutEffect-CGVigsOD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cjl83e0d.js";import"./with-selector-CWBhjIMH.js";import"./FloatingRootStore-CVbGQO-X.js";import"./useOpenChangeComplete-B2xS3UzN.js";import"./useAnimationFrame-L-HbKs6Q.js";import"./useOnMount-DfKOv3SJ.js";import"./useTimeout-B77OUowz.js";import"./useTransitionStatus-dfgLb1Df.js";import"./store-DNZEgV7x.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-tnYAwnbP.js";import"./useBaseUiId-BkmxpZzc.js";import"./safePolygon-CZmMmq8T.js";import"./useFocus-BjcPp8Oc.js";import"./usePopupHandleStore-DcLp69LB.js";import"./FloatingPortalLite-BrmeB071.js";import"./usePositioner-BNhB3pWF.js";import"./DirectionContext-DnvoCqye.js";import"./as-child-button-BApjSmwu.js";import"./overlay-events-Do1GZ1fI.js";/* empty css                            */import"./PopoverPopup-DjKfVe1c.js";import"./useButton-Dm-T6542.js";import"./useTriggerFocusGuards-n5K5El6C.js";import"./useOpenInteractionType-Bmta83N9.js";import"./useValueChanged-A7HEWwG-.js";import"./inertValue-Dtvg3_Ul.js";import"./useTriggerSwitchTransition-Ckm5AsIR.js";import"./useAnchoredPopupScrollLock-D9zgCeLg.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DuPvxjTZ.js";import"./PreviewCardPopup-BLA_7h88.js";import"./use-group-length-HzJz2Bnm.js";const{expect:b,userEvent:o,within:y}=__STORYBOOK_MODULE_TEST__;function T({tone:e,weight:h,as:t,...w}){const x={...w,tone:e==="variant"?void 0:e,weight:h==="variant"?void 0:h};return t==="span"?v.jsx(f,{...x,as:"span"}):v.jsx(f,{...x,as:"p"})}const Rt={title:"Components/Content/Typography",component:f,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["children","variant","tone","weight","as","tooltipIfTruncated"]},docs:{description:{component:"Proxy's text roles preserve their existing metrics: body 14px with relaxed lines, title 20px, subtitle 14px, and footnote 12px. Body-compact uses 14px/20px; caption uses 12px/16px. Section-title uses 18px/28px bold; body-large 16px/24px regular; title-compact 20px/28px semibold; detail 13.5px with relaxed lines. Both compact roles default to regular reading ink and regular weight. Variant keeps the role's ink and emphasis: footnote is muted; subtitle is semibold. Optional tone and weight change only ink or emphasis. Use as=span inside a control; all other roles remain paragraphs, not semantic headings. The host owns layout, wrapping and truncation. A truncation tooltip appears only when the actual text element overflows. See Typography.contract.json and Typography.md for anatomy, compatibility and usage."}}},args:{children:"Recipe summary",variant:"body",tone:"variant",weight:"variant",as:"p",tooltipIfTruncated:!1},argTypes:{children:{control:"text",name:"Text"},variant:{control:"inline-radio",options:["body","body-compact","title","subtitle","footnote","caption","section-title","body-large","title-compact","detail"]},tone:{control:"inline-radio",options:["variant","default","muted"],description:"Variant keeps the role's ink. Default explicitly selects regular reading ink, including on a footnote."},weight:{control:"inline-radio",options:["variant","medium","semibold"],description:"Variant keeps the role's emphasis. Medium and semibold preserve its font size and line height."},as:{control:"inline-radio",options:["p","span"]},tooltipIfTruncated:{control:"boolean"}},render:e=>v.jsx(T,{...e})},r={},a={args:{tone:"muted"}},n={args:{variant:"body-compact"}},i={args:{variant:"caption"}},s={args:{variant:"section-title"}},p={args:{variant:"body-large"}},c={args:{variant:"title-compact"}},m={args:{variant:"detail"}},l={args:{variant:"footnote",weight:"medium"}},d={args:{variant:"footnote",tone:"default"}},u={args:{as:"span",variant:"subtitle"}},g={args:{children:"A complete formulation summary",tooltipIfTruncated:!0},play:async({canvasElement:e})=>{const t=y(e).getByText("A complete formulation summary");Object.defineProperties(t,{scrollWidth:{configurable:!0,value:200},clientWidth:{configurable:!0,value:100}}),await o.hover(t),await b(await y(e.ownerDocument.body).findByRole("tooltip")).toHaveTextContent("A complete formulation summary"),await o.unhover(t),Object.defineProperties(t,{scrollWidth:{configurable:!0,value:100},clientWidth:{configurable:!0,value:100}}),await o.hover(t),await b(y(e.ownerDocument.body).queryByRole("tooltip")).not.toBeInTheDocument(),await o.unhover(t),Reflect.deleteProperty(t,"scrollWidth"),Reflect.deleteProperty(t,"clientWidth")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "muted"
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "body-compact"
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "caption"
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "section-title"
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "body-large"
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "title-compact"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "detail"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "footnote",
    weight: "medium"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "footnote",
    tone: "default"
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    as: "span",
    variant: "subtitle"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: "A complete formulation summary",
    tooltipIfTruncated: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const text = canvas.getByText("A complete formulation summary");
    // The story tests both branches without imposing host layout on Typography.
    Object.defineProperties(text, {
      scrollWidth: {
        configurable: true,
        value: 200
      },
      clientWidth: {
        configurable: true,
        value: 100
      }
    });
    await userEvent.hover(text);
    await expect(await within(canvasElement.ownerDocument.body).findByRole("tooltip")).toHaveTextContent("A complete formulation summary");
    await userEvent.unhover(text);
    Object.defineProperties(text, {
      scrollWidth: {
        configurable: true,
        value: 100
      },
      clientWidth: {
        configurable: true,
        value: 100
      }
    });
    await userEvent.hover(text);
    await expect(within(canvasElement.ownerDocument.body).queryByRole("tooltip")).not.toBeInTheDocument();
    await userEvent.unhover(text);
    Reflect.deleteProperty(text, "scrollWidth");
    Reflect.deleteProperty(text, "clientWidth");
  }
}`,...g.parameters?.docs?.source}}};const Ct=["Playground","MutedBody","CompactBody","Caption","SectionTitle","LargeBody","CompactTitle","Detail","MediumFootnote","ReadingFootnote","InlineContent","TooltipOnlyWhenTruncated"];export{i as Caption,n as CompactBody,c as CompactTitle,m as Detail,u as InlineContent,p as LargeBody,l as MediumFootnote,a as MutedBody,r as Playground,d as ReadingFootnote,s as SectionTitle,g as TooltipOnlyWhenTruncated,Ct as __namedExportsOrder,Rt as default};
