import{j as e,r as b}from"./iframe-BYpAoB9D.js";import{S as P,a as y,b as C,c as O,e as j,f as k,d as o,g as L,h as T}from"./select-Bd1pYc1V.js";import{i as W}from"./input-sizes-Ca1GUdUz.js";import{P as B,a as D,b as E}from"./popover-C52pD19K.js";import{I as N}from"./icon-O-13XO2N.js";import{C as R}from"./chevron-down-BXd6jel1.js";import{B as F}from"./button-H-gECZ5C.js";import{S as U}from"./sparkles-DlRpGzbe.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./floating-BNEmHnI0.js";import"./check-2j4T2NeR.js";import"./createLucideIcon-CMvDxk2H.js";import"./SelectSeparator-ChEpDyBL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-GpeqIV8F.js";import"./ListboxSeparator-Cl7iy1Ry.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-Bh8lrvnU.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./useAnimationFrame-DNqlo5CN.js";import"./useOnMount-D-0M1rid.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-mhlZQ2k5.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./useTimeout-BPuS_Jw8.js";import"./useTransitionStatus-DDpov-BE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-YbCs8Dlr.js";import"./useValueAsRef-DIUZOM9e.js";import"./useSetFieldFocused-BSsp_F6m.js";import"./useBaseUiId-BGvFe0E5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./getPseudoElementBounds-DQYEgo9s.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BiZbaImI.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./useTypeahead-BN-byAH4.js";import"./useButton-CHKdSRLE.js";import"./inertValue-BaW1TAh7.js";import"./CompositeList-Bdr6PP7m.js";import"./useCompositeListItem-C2AZfixZ.js";import"./usePositioner-BWLEuXhN.js";import"./DirectionContext-Bt79W3cO.js";import"./useAnchoredPopupScrollLock-DRYgCJiO.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-LhSaLax2.js";import"./composite-DrRmP47D.js";import"./CSPContext-CfqKdxHx.js";import"./PopoverPopup-CaTpeImv.js";import"./store-BNlEwhbk.js";import"./useTriggerFocusGuards-CUPmmxSq.js";import"./safePolygon-De41rPVJ.js";import"./usePopupHandleStore-DvPPeho2.js";import"./useTriggerSwitchTransition-CUk6wegO.js";import"./indicator-DnRND5ql.js";import"./Button-DcBo1mpd.js";import"./loader-circle-BQdQ5Qnc.js";const z=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],$=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,a)=>({value:`ingredient-${a+1}`,label:`Ingredient ${a+1}`}))];function I({size:r,inset:a,itemSize:n,label:s="Ingredient",appearance:i,disabled:t,invalid:A,placeholder:G,defaultOpen:w,options:v,withDescriptions:V=!1}){const x=i==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(P,{items:v,disabled:t,defaultOpen:w,defaultValue:null,children:[e.jsx(y,{"aria-label":s,size:r,inset:a,appearance:i,leadingIcon:x?e.jsx(U,{}):void 0,showIndicator:!x,"aria-invalid":A||void 0,children:e.jsx(C,{placeholder:G})}),e.jsx(O,{children:v.map(l=>e.jsx(o,{size:n,value:l.value,description:V?l.description:void 0,children:l.label},l.value))})]})})})}const or={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",inset:"default",itemSize:"default",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:z},argTypes:{size:{control:"inline-radio",options:W},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},inset:{control:"inline-radio",options:["default","compact"],if:{arg:"appearance",eq:"default"}},itemSize:{control:"inline-radio",options:["default","xsmall"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(I,{...r})},p={},c={args:{size:"small",inset:"compact",itemSize:"xsmall",label:"Unit",placeholder:"Pick a unit",options:[{value:"g",label:"g"},{value:"kg",label:"kg"}]}},m={args:{defaultOpen:!0}},d={args:{appearance:"ai",size:"small",placeholder:"Agent"}},u={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},g={args:{defaultOpen:!0},render:r=>e.jsx(I,{...r,withDescriptions:!0})},h={args:{defaultOpen:!0,options:$,placeholder:"Pick one"}},f={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(P,{defaultOpen:!0,defaultValue:"apple",items:z,children:[e.jsx(y,{"aria-label":"Ingredient",size:r,children:e.jsx(C,{})}),e.jsxs(O,{children:[e.jsxs(j,{children:[e.jsx(k,{children:"Fruit"}),e.jsx(o,{value:"apple",children:"Apple"}),e.jsx(o,{value:"pear",children:"Pear"})]}),e.jsx(L,{}),e.jsxs(j,{children:[e.jsx(k,{children:"Berries"}),e.jsx(o,{value:"cherry",children:"Cherry"}),e.jsx(o,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})},S={render:function(){const[a,n]=b.useState(!1),[s,i]=b.useState("Viewer");return e.jsxs(B,{open:a,onOpenChange:n,children:[e.jsxs(D,{render:e.jsx(T,{"aria-label":`Role: ${s}`}),children:[e.jsx("span",{children:s}),e.jsx(N,{size:"small",tone:"muted",children:e.jsx(R,{})})]}),e.jsx(E,{"aria-label":"Choose a role",layout:"picker",align:"start",children:["Viewer","Editor"].map(t=>e.jsx(F,{emphasis:"ghost",fullWidth:!0,align:"start","aria-pressed":t===s,onClick:()=>{i(t),n(!1)},children:t},t))})]})}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: "small",
    inset: "compact",
    itemSize: "xsmall",
    label: "Unit",
    placeholder: "Pick a unit",
    options: [{
      value: "g",
      label: "g"
    }, {
      value: "kg",
      label: "kg"
    }]
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  }
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-select-story-frame">
      <div className="pf-select-story-field">
        <Select defaultOpen defaultValue="apple" items={fruits}>
          <SelectTrigger aria-label="Ingredient" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Fruit</SelectGroupLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Berries</SelectGroupLabel>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape" disabled>
                Grape
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
}`,...f.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function RolePicker() {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("Viewer");
    return <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<SelectionFieldTrigger aria-label={\`Role: \${value}\`} />}>
          <span>{value}</span>
          <Icon size="small" tone="muted">
            <ChevronDown />
          </Icon>
        </PopoverTrigger>
        <PopoverContent aria-label="Choose a role" layout="picker" align="start">
          {["Viewer", "Editor"].map(role => <Button key={role} emphasis="ghost" fullWidth align="start" aria-pressed={role === value} onClick={() => {
          setValue(role);
          setOpen(false);
        }}>
              {role}
            </Button>)}
        </PopoverContent>
      </Popover>;
  }
}`,...S.parameters?.docs?.source}}};const nr=["Playground","CompactUnits","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups","CustomPicker"];export{d as AiAppearance,u as AiWorkspaceAppearance,c as CompactUnits,S as CustomPicker,h as LongList,m as Open,p as Playground,g as WithDescription,f as WithGroups,nr as __namedExportsOrder,or as default};
