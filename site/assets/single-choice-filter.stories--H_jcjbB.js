import{j as i,r as m}from"./iframe-BEV99J4v.js";import{S as l,F as p}from"./single-choice-filter-B7DG7spG.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CSJFg4LK.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CRw8F3lt.js";import"./createLucideIcon-QzCWdexp.js";import"./AccordionPanel-DNxIq33h.js";import"./useControlled-DB9CvJjX.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./useRenderElement-Be_yXVG8.js";import"./CompositeList-CZovprCc.js";import"./useCompositeListItem-B6PVcBfB.js";import"./useBaseUiId-DyqorJSx.js";import"./reason-parts-Ce9NYsGn.js";import"./useCollapsiblePanel-CHHmL_vC.js";import"./useTransitionStatus-DOmbJiKg.js";import"./useAnimationFrame-oxo6o4pR.js";import"./useOnMount-C2YY0QZ-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-D2ONoCO9.js";import"./useValueAsRef-DL8V_dig.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-D1fECkXq.js";import"./RadioGroup-yQVpJD6i.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-mvFcTfYD.js";import"./CompositeRoot-ZsH8iF6k.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CHnL6KHd.js";import"./CompositeItem-CpiTvMCM.js";import"./useCompositeItem-aoIT2RRw.js";import"./FieldItemContext-CmZ5Sqgh.js";import"./useAriaLabelledBy-X51zKSsY.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-oxRkNTMh.js";import"./radio-group-DfWgq5W8.js";/* empty css                 */import"./check-CXdtwAyf.js";import"./circle-B38xc1tp.js";import"./RadioIndicator-2jKMnWyk.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
