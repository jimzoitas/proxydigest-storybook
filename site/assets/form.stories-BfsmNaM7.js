import{r as s,j as e}from"./iframe--lUCpGgJ.js";import{F as Ae,C as qe,u as Ce,a as Oe}from"./index.esm-BZN2dZUc.js";import{L as ee}from"./label-DooSui06.js";import{c as Y}from"./cn-M6QGW1UD.js";import{a as U,u as w}from"./useIsoLayoutEffect-bOg3ttA8.js";import{b as ne,L as We,a as we,D as $e,F as Ue,f as je,u as Ge}from"./useSetFieldFocused-WlS383F-.js";import{g as xe,b as Ye,c as Ke}from"./RadioGroup-DyYwz-ak.js";import{a as Je,u as Fe}from"./useRenderElement-p3KQMu65.js";import{u as Re}from"./useBaseUiId-CmvV9zgr.js";import{i as Qe,b as Xe}from"./floating-ui.utils.dom-D5l3PkOu.js";import{o as Ze}from"./element-Dy7Qetp6.js";import{g as et,f as tt}from"./constants-BPAOrX0T.js";import{u as ot}from"./FieldItemContext-De6p-tkx.js";import{u as rt}from"./useRender-aRmiq9Wg.js";import{i as te}from"./input-sizes-Ca1GUdUz.js";import{I as Ie}from"./input-D6m9fEcN.js";import{S as Se,a as Ee,b as Ne,c as Be,d as G}from"./select-V6hUipTI.js";import{T as ke}from"./textarea-yLHIvfIa.js";import{C as nt}from"./checkbox-C-oFd59x.js";import{R as at,a as ye}from"./radio-group-GOaveHuZ.js";import{S as st}from"./switch-B5_RZdMX.js";import{S as it}from"./slider-HangMQdA.js";import{C as lt,a as dt,j as ct,b as mt,c as ut,e as pt,f as ft}from"./combobox-DdNeFIXF.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./reason-parts-DcNCdtyY.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./useAnimationFrame-DJlJwFVj.js";import"./useOnMount-CKiozzbL.js";import"./useButton-CLntik08.js";import"./CompositeRoot-CevENbg5.js";import"./CompositeList-CEWjbYfm.js";import"./useCompositeListItem-CT3YTGHT.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./DirectionContext-CKSJ0XQW.js";import"./CompositeItem-Td_is5bR.js";import"./useCompositeItem-CgQ7HqzT.js";import"./useAriaLabelledBy-BBo-BAJ7.js";import"./serializeValue-B8e3iXO-.js";import"./useControlled-CtK9112n.js";import"./useTimeout-BnJoqPgA.js";import"./useValueChanged-B9-UOONt.js";/* empty css                    */import"./Input-Cq3G3ehn.js";import"./chevron-down-DSLFFfBO.js";import"./createLucideIcon-C5mvLbmv.js";import"./floating-BNEmHnI0.js";import"./check-DeM7WbxY.js";import"./icon-tE66oBt1.js";import"./SelectSeparator-B2N1_wvd.js";import"./ListboxSeparator-bxpIsJMW.js";import"./FloatingRootStore-LyiEKf0l.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D7AccLJt.js";import"./index-BtBE2jrx.js";import"./with-selector-DACimwEk.js";import"./useTransitionStatus-DUmdn6aK.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BSBUC7yl.js";import"./getPseudoElementBounds-C56xzjwm.js";import"./useOpenInteractionType-C7ga23Y7.js";import"./useTypeahead-BNdsGf-G.js";import"./inertValue-TlfOUCXb.js";import"./usePositioner-AN-MOvSR.js";import"./useAnchoredPopupScrollLock-DLoSyIyZ.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DhlZ8_28.js";import"./CSPContext-CXM_J4EY.js";/* empty css                 */import"./minus-iP896LlP.js";import"./CheckboxIndicator-CgfoGOpt.js";import"./circle-DNBJ8ZGw.js";import"./RadioIndicator-BM7co08D.js";import"./SwitchThumb-Z1jctH-V.js";import"./SliderIndicator-a7zrsj7h.js";import"./valueToPercent-BBYIR6De.js";import"./stringifyLocale-BMPUsiav.js";import"./badge-pbfSMbs_.js";import"./x-B_IGVZT9.js";import"./search-D4rL3bfb.js";import"./button-BOyeWldh.js";import"./loader-circle-D4CmQA_B.js";import"./sparkle-DzfceqWB.js";import"./plus-B-3lRGnl.js";import"./sparkles-C6GMV3H6.js";import"./indicator-DqV4-16O.js";import"./Button-V4mRU_4t.js";import"./getHighlightReason-CLOCAUlB.js";import"./filter-fBJKCqzT.js";import"./useInitialLiveRegionTextMutation-DvqqLNTQ.js";function gt(o,n){const r=Re(o);return U(()=>(n(r),()=>{n(t=>t===r?void 0:t)}),[r,n]),r}function ht(o={}){const{id:n,fallbackControlId:r,native:t=!1,setLabelId:i,focusControl:c}=o,{controlId:g,setLabelId:u}=ne(),h=w(m=>{u(m),i?.(m)}),p=gt(n,h),l=g??r;function x(m){if(c){c(m,l);return}if(!l)return;const f=bt(m.currentTarget,l);Qe(f)&&xt(f)}function d(m){const f=et(m.nativeEvent);tt(f,"button,input,select,textarea")||(!m.defaultPrevented&&m.detail>1&&m.preventDefault(),!t&&x(m))}return t?{id:p,htmlFor:l,onMouseDown:d}:{id:p,onClick:d,onPointerDown(m){m.preventDefault()}}}function bt(o,n){let r=o.getRootNode();for(;Xe(r);){const t=r.getElementById(n);if(t)return t;r=r.host.getRootNode()}return Ze(o).getElementById(n)}function xt(o){o.focus({focusVisible:!0})}const yt=function(n){const r=Re(),[t,i]=s.useState(r),[c,g]=s.useState(),[u,h]=s.useState([]),p=t===void 0?r:t,l=Je(()=>new Map),{messageIds:x}=ne(),d=w((v,R)=>{const j=l.current;R===void 0?j.delete(v):j.set(v,R),i(E=>{if(j.size===0)return E;let N;for(const a of j.values()){if(a===E)return E;N===void 0&&(N=a)}return N})}),m=w(()=>{l.current.size===0&&i(r)}),f=s.useCallback(v=>{const R=v["aria-describedby"]?v["aria-describedby"].split(" "):[];return R.push(...x,...u),{...v,"aria-describedby":Array.from(new Set(R)).join(" ")||void 0}},[x,u]),C=s.useMemo(()=>({controlId:p,registerControlId:d,resetControlId:m,labelId:c,setLabelId:g,messageIds:u,setMessageIds:h,getDescriptionProps:f}),[p,d,m,c,g,u,h,f]);return e.jsx(We.Provider,{value:C,children:n.children})};function vt(o){const{change:n,commit:r,invalid:t,markedDirtyRef:i,name:c,setRegisteredFieldName:g,registeredFieldIdRef:u,setValidityData:h,validityData:p}=o,{formRef:l}=we(),x=s.useRef(null),d=s.useRef(null),m=s.useRef(!1),f=w(()=>{const a=d.current;if(a)return a.getValue?a.getValue():a.value});function C(a){return a.value===void 0?f():a.value}const v=w(()=>{const a=d.current;if(i.current=!0,!a){r(p.value);return}r(C(a))});function R(){const a=d.current;!a||!a.id||l.current.fields.set(a.id,{getValue:f,name:c??a.name,controlRef:a.controlRef,validityData:xe(p,t),validate:v})}function j(a=d.current?.id){a&&l.current.fields.delete(a)}function E(a){if(m.current)return;m.current=!0;const y=C(a);h(F=>F.initialValue===y?F:{...F,initialValue:y})}U(()=>{const a=d.current;!a||!a.id||(g(c?void 0:a.name),l.current.fields.set(a.id,{getValue:f,name:c??a.name,controlRef:a.controlRef,validityData:xe(p,t),validate:v}))},[l,f,t,c,g,v,p]),U(()=>{const a=l.current.fields;return()=>{const y=d.current?.id;y&&a.delete(y)}},[l]);const N=w((a,y)=>{if(!y){x.current===a&&(x.current=null,n(void 0,!0),j(),d.current=null,g(void 0),u.current=void 0);return}const F=d.current?.id,L=x.current;L&&L!==a&&n(void 0,!0),x.current=a,d.current=y,c||g(y.name),u.current=y.id,F&&F!==y.id&&j(F),E(y),R()});return[v,N]}const Ct=s.forwardRef(function(n,r){const{errors:t,validationMode:i,submitCountRef:c}=we(),{render:g,className:u,validate:h,validationDebounceTime:p=0,validationMode:l=i,name:x,disabled:d=!1,invalid:m,dirty:f,touched:C,actionsRef:v,style:R,...j}=n,E=Ye(!0)?.disabled,N=w(h||(()=>null)),a=E||d,[y,F]=s.useState(!1),[L,Pe]=s.useState(!1),[ie,le]=s.useState(!1),[de,ce]=s.useState(!1),Te=s.useRef(void 0),J=f??L,me=C??y,M=s.useRef(J),ue=s.useRef(void 0),[Le,Me]=s.useState(),k=x??Le;U(()=>{f!==void 0&&(M.current=f)},[f]);const pe=w(z=>{f===void 0&&(z&&(M.current=!0),Pe(z))}),fe=w(z=>{C===void 0&&F(z)}),Q=w(()=>l==="onChange"||l==="onSubmit"&&c.current>0),X=k&&Object.hasOwn(t,k)?t[k]:null,_e=!!(Array.isArray(X)?X.length:X),D=m===!0||_e,[V,Z]=s.useState({state:$e,error:"",errors:[],value:null,initialValue:null}),ge=!D&&(a?null:V.state.valid),_=s.useMemo(()=>({disabled:a,touched:me,dirty:J,valid:ge,filled:ie,focused:de}),[a,me,J,ge,ie,de]),H=Ke({setValidityData:Z,validate:N,validityData:V,validationDebounceTime:p,invalid:D,markedDirtyRef:M,state:_,shouldValidateOnChange:Q,validationMode:l,registeredFieldIdRef:ue}),[he,be]=vt({change:H.change,commit:H.commit,invalid:D,markedDirtyRef:M,name:x,setRegisteredFieldName:Me,registeredFieldIdRef:ue,setValidityData:Z,validityData:V});s.useImperativeHandle(v,()=>({validate:he}),[he]);const He=s.useMemo(()=>({invalid:D,name:k,validityData:V,setValidityData:Z,disabled:a,setTouched:fe,setDirty:pe,setFilled:le,setFocused:ce,focusOwnerRef:Te,validationMode:l,shouldValidateOnChange:Q,state:_,registerFieldControl:be,validation:H}),[D,k,V,a,fe,pe,le,ce,l,Q,_,be,H]),ze=Fe("div",n,{ref:r,state:_,props:j,stateAttributesMapping:je});return e.jsx(Ue.Provider,{value:He,children:ze})}),wt=s.forwardRef(function(n,r){return e.jsx(yt,{children:e.jsx(Ct,{...n,ref:r})})}),jt=s.forwardRef(function(n,r){const{render:t,className:i,style:c,id:g,nativeLabel:u=!0,...h}=n,p=Ge(!1),l=ot(),{labelId:x}=ne(),d={...p.state,disabled:p.disabled||l.disabled},m=s.useRef(null),f=ht({id:x??g,native:u});return Fe("label",n,{ref:[r,m],state:d,props:[f,h],stateAttributesMapping:je})}),ae=s.createContext(void 0),se=s.createContext(void 0),Ft=Ae;function I(o){return e.jsx(ae.Provider,{value:{name:o.name},children:e.jsx(qe,{...o})})}function Rt(){const o=s.useContext(ae),n=Ce();if(!(!o||!n))return n.getFieldState(o.name,n.formState).error}function K(){const o=s.useContext(ae),n=s.useContext(se),{getFieldState:r,formState:t}=Ce();if(!o?.name)throw new Error("useFormField should be used within <FormField>");const i=n?.id??o.name;return{id:i,name:o.name,formItemId:`${i}-form-item`,formDescriptionId:`${i}-form-item-description`,formMessageId:`${i}-form-item-message`,...r(o.name,t)}}function B({className:o,...n}){const r=s.useId(),t=Rt();return e.jsx(se.Provider,{value:{id:r},children:e.jsx(wt,{className:Y("pf-form-item",o),invalid:!!t,...n})})}function S({className:o,...n}){const{error:r,formItemId:t}=K(),i=s.useContext(se)!==void 0,c=Y("pf-label pf-form-label",o);return i?e.jsx(jt,{className:c,htmlFor:t,...n}):e.jsx(ee,{className:c,"data-invalid":r?"":void 0,htmlFor:t,...n})}function P({children:o}){const{error:n,formItemId:r,formDescriptionId:t,formMessageId:i}=K();return rt({render:o,props:{id:r,"aria-describedby":n?`${t} ${i}`:t,"aria-invalid":!!n}})}function $({className:o,...n}){const{formDescriptionId:r}=K();return e.jsx("p",{id:r,className:Y("pf-form-description",o),...n})}function oe({className:o,children:n,...r}){const{error:t,formMessageId:i}=K(),c=t?String(t.message):n;return c?e.jsx("p",{id:i,className:Y("pf-form-message",o),...r,children:c}):null}I.__docgenInfo={description:"Connects one React Hook Form field to the controls rendered inside it.",methods:[],displayName:"FormField"};B.__docgenInfo={description:"Groups a label, its control, a description and an error message.",methods:[],displayName:"FormItem",props:{className:{required:!1,tsType:{name:"string"},description:""}}};S.__docgenInfo={description:"The label of a form item. It points at the item's control by id.\nInside a FormItem it is a Base UI Field.Label, which also names Base UI controls whose\n`id` lands on a hidden input (Checkbox, Switch). Outside one it is a plain Label.",methods:[],displayName:"FormLabel",props:{className:{required:!1,tsType:{name:"string"},description:""}}};$.__docgenInfo={description:"Helper text under a control.",methods:[],displayName:"FormDescription"};oe.__docgenInfo={description:"The field's error message, or its children. Renders nothing when there is neither.",methods:[],displayName:"FormMessage"};const{expect:b,userEvent:T,waitFor:ve,within:re}=__STORYBOOK_MODULE_TEST__,gr={title:"Design System Package/Form"};function De({withErrors:o}){const n=Oe({defaultValues:{name:"",language:"English",notes:"",terms:!1,plan:"free",alerts:!0,volume:40}}),{setError:r}=n;return s.useEffect(()=>{o&&(r("name",{message:"Name is required"}),r("terms",{message:"Accept the terms to continue"}))},[o,r]),e.jsx(Ft,{...n,children:e.jsxs("form",{className:"pf-form-story",children:[e.jsx(I,{name:"name",render:({field:t})=>e.jsxs(B,{children:[e.jsx(S,{children:"Name"}),e.jsx(P,{children:e.jsx(Ie,{...t})}),e.jsx($,{children:"Shown on your profile"}),e.jsx(oe,{})]})}),e.jsx(I,{name:"language",render:({field:t})=>e.jsxs(B,{children:[e.jsx(S,{children:"Language"}),e.jsxs(Se,{name:t.name,value:t.value,onValueChange:t.onChange,children:[e.jsx(P,{children:e.jsx(Ee,{ref:t.ref,onBlur:t.onBlur,children:e.jsx(Ne,{})})}),e.jsxs(Be,{children:[e.jsx(G,{value:"English",children:"English"}),e.jsx(G,{value:"Greek",children:"Greek"})]})]}),e.jsx($,{children:"Preferred display language"})]})}),e.jsx(I,{name:"notes",render:({field:t})=>e.jsxs(B,{children:[e.jsx(S,{children:"Notes"}),e.jsx(P,{children:e.jsx(ke,{...t})}),e.jsx($,{children:"Anything we should know"})]})}),e.jsx(I,{name:"terms",render:({field:t})=>e.jsxs(B,{children:[e.jsxs("div",{className:"pf-form-story-row",children:[e.jsx(P,{children:e.jsx(nt,{checked:t.value,onCheckedChange:t.onChange})}),e.jsx(S,{children:"Accept the terms"})]}),e.jsx(oe,{})]})}),e.jsx(I,{name:"plan",render:({field:t})=>e.jsxs("div",{className:"pf-form-item",children:[e.jsx(S,{id:"story-plan-label",children:"Plan"}),e.jsxs(at,{"aria-labelledby":"story-plan-label",value:t.value,onValueChange:t.onChange,children:[e.jsxs(ee,{className:"pf-form-story-row",children:[e.jsx(ye,{value:"free"})," Free"]}),e.jsxs(ee,{className:"pf-form-story-row",children:[e.jsx(ye,{value:"team"})," Team"]})]})]})}),e.jsx(I,{name:"alerts",render:({field:t})=>e.jsx(B,{children:e.jsxs("div",{className:"pf-form-story-row",children:[e.jsx(P,{children:e.jsx(st,{checked:t.value,onCheckedChange:t.onChange})}),e.jsx(S,{children:"Email alerts"})]})})}),e.jsx(I,{name:"volume",render:({field:t})=>e.jsxs(B,{children:[e.jsx(S,{children:"Volume"}),e.jsx(it,{thumbLabels:["Volume"],value:t.value,onValueChange:t.onChange})]})})]})})}const A={parameters:{docs:{description:{story:"Hover over Name, Notes or the language selector to see the stronger neutral border. Click or Tab into a field to see its blue focus border. Switch color schemes to compare both palettes."}}},render:()=>e.jsx(De,{withErrors:!1})},q={render:()=>e.jsx(De,{withErrors:!0})};function Ve({disabled:o,size:n}){return e.jsxs("div",{className:"pf-form-story",children:[e.jsxs("div",{className:"pf-form-story-row",children:[e.jsx(Ie,{size:n,"aria-label":"Name",placeholder:"Name",disabled:o}),e.jsxs(Se,{disabled:o,children:[e.jsx(Ee,{size:n,"aria-label":"Category",children:e.jsx(Ne,{placeholder:"Category"})}),e.jsxs(Be,{children:[e.jsx(G,{value:"Dairy",children:"Dairy"}),e.jsx(G,{value:"Grains",children:"Grains"})]})]})]}),e.jsxs("div",{className:"pf-form-story-row",children:[e.jsx(ke,{"aria-label":"Notes",placeholder:"Notes",size:n,disabled:o}),e.jsxs(lt,{items:["Milk","Oats"],disabled:o,children:[e.jsx(dt,{size:n,"aria-label":"Ingredient",children:e.jsx(ct,{placeholder:"Ingredient"})}),e.jsxs(mt,{children:[e.jsx(ut,{size:n,"aria-label":"Search ingredients",placeholder:"Search"}),e.jsx(pt,{children:r=>e.jsx(ft,{value:r,children:r},r)})]})]})]})]})}const O={parameters:{docs:{description:{story:"Compare each Input with its Select, single-row Textarea and Combobox. Medium is the default. Multiline fields and wrapping selections may grow while keeping the corners of their chosen size."}}},render:()=>e.jsx("div",{className:"pf-form-story",children:te.map(o=>e.jsxs("div",{className:"pf-form-story",role:"group","aria-label":o,children:[e.jsx("strong",{children:o}),e.jsx(Ve,{size:o,disabled:!1})]},o))}),play:async({canvasElement:o})=>{const n=re(o);await Promise.all(te.flatMap(r=>{const t=re(n.getByRole("group",{name:r})),i=t.getByRole("textbox",{name:"Name"});return[i,t.getByRole("textbox",{name:"Notes"}),t.getByRole("combobox",{name:"Category"}),t.getByRole("combobox",{name:"Ingredient"})].map(async g=>{if(await b(g).toHaveAttribute("data-size",r),!g.getClientRects().length)return;const u=getComputedStyle(g),h=u.getPropertyValue(`--group-input-field-height-${r}`).trim(),p=u.getPropertyValue(`--group-input-field-radius-${r}`).trim();await b(g.getBoundingClientRect().height).toBe(parseFloat(h)),await b(u.borderRadius).toBe(p),await b(u.borderWidth).toBe(getComputedStyle(i).borderWidth)})}))}},W={args:{disabled:!1,size:"medium"},argTypes:{disabled:{control:"boolean"},size:{control:"select",options:te}},parameters:{docs:{description:{story:"Compare the borders at rest, on hover and during focus in both themes. Select and Combobox keep the active edge while their popups are open."}}},render:o=>e.jsx(Ve,{...o}),play:async({canvasElement:o,args:n})=>{const r=re(o),t=r.getByRole("textbox",{name:"Name"}),i=r.getByRole("textbox",{name:"Notes"}),c=r.getByRole("combobox",{name:"Category"}),g=r.getByRole("combobox",{name:"Ingredient"});if(n.disabled){await b(t).toBeDisabled(),await b(i).toBeDisabled(),await b(c).toBeDisabled(),await b(g).toBeDisabled();return}const u=t.getClientRects().length>0,h=d=>{const{borderColor:m,borderWidth:f,boxShadow:C}=getComputedStyle(d);return{borderColor:m,borderWidth:f,boxShadow:C}},p=h(t);u&&(await b(h(i)).toEqual(p),await b(h(c)).toEqual(p),await b(h(g)).toEqual(p)),await T.click(t),await b(t).toHaveFocus();const l=h(t);u&&await b(l.borderColor).not.toBe(p.borderColor),await T.click(i),await b(i).toHaveFocus(),u&&await b(h(i)).toEqual(l);const x=async d=>{await T.click(d),await ve(()=>b(d).toHaveAttribute("aria-expanded","true")),u&&await b(h(d)).toEqual(l),await T.keyboard("{Escape}"),await ve(()=>b(d).toHaveAttribute("aria-expanded","false"))};await x(c),await x(g),await T.click(o)}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Hover over Name, Notes or the language selector to see the stronger neutral border. Click or Tab into a field to see its blue focus border. Switch color schemes to compare both palettes."
      }
    }
  },
  render: () => <StoryForm withErrors={false} />
}`,...A.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <StoryForm withErrors />
}`,...q.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Compare each Input with its Select, single-row Textarea and Combobox. Medium is the default. Multiline fields and wrapping selections may grow while keeping the corners of their chosen size."
      }
    }
  },
  render: () => <div className="pf-form-story">
      {inputSizes.map(size => <div className="pf-form-story" key={size} role="group" aria-label={size}>
          <strong>{size}</strong>
          <FieldExamples size={size} disabled={false} />
        </div>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await Promise.all(inputSizes.flatMap(size => {
      const fields = within(canvas.getByRole("group", {
        name: size
      }));
      const input = fields.getByRole("textbox", {
        name: "Name"
      });
      const controls = [input, fields.getByRole("textbox", {
        name: "Notes"
      }), fields.getByRole("combobox", {
        name: "Category"
      }), fields.getByRole("combobox", {
        name: "Ingredient"
      })];
      return controls.map(async field => {
        await expect(field).toHaveAttribute("data-size", size);
        // Only the browser loads the generated CSS and performs layout.
        if (!field.getClientRects().length) return;
        const style = getComputedStyle(field);
        const height = style.getPropertyValue(\`--group-input-field-height-\${size}\`).trim();
        const radius = style.getPropertyValue(\`--group-input-field-radius-\${size}\`).trim();
        await expect(field.getBoundingClientRect().height).toBe(parseFloat(height));
        await expect(style.borderRadius).toBe(radius);
        await expect(style.borderWidth).toBe(getComputedStyle(input).borderWidth);
      });
    }));
  }
}`,...O.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    size: "medium"
  },
  argTypes: {
    disabled: {
      control: "boolean"
    },
    size: {
      control: "select",
      options: inputSizes
    }
  },
  parameters: {
    docs: {
      description: {
        story: "Compare the borders at rest, on hover and during focus in both themes. Select and Combobox keep the active edge while their popups are open."
      }
    }
  },
  render: args => <FieldExamples {...args} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", {
      name: "Name"
    });
    const notes = canvas.getByRole("textbox", {
      name: "Notes"
    });
    const category = canvas.getByRole("combobox", {
      name: "Category"
    });
    const ingredient = canvas.getByRole("combobox", {
      name: "Ingredient"
    });
    if (args.disabled) {
      await expect(input).toBeDisabled();
      await expect(notes).toBeDisabled();
      await expect(category).toBeDisabled();
      await expect(ingredient).toBeDisabled();
      return;
    }

    // The portable runner has no CSS. Canvas also checks the painted field edges.
    const painted = input.getClientRects().length > 0;
    const edge = (field: HTMLElement) => {
      const {
        borderColor,
        borderWidth,
        boxShadow
      } = getComputedStyle(field);
      return {
        borderColor,
        borderWidth,
        boxShadow
      };
    };
    const resting = edge(input);
    if (painted) {
      await expect(edge(notes)).toEqual(resting);
      await expect(edge(category)).toEqual(resting);
      await expect(edge(ingredient)).toEqual(resting);
    }
    await userEvent.click(input);
    await expect(input).toHaveFocus();
    const active = edge(input);
    if (painted) await expect(active.borderColor).not.toBe(resting.borderColor);
    await userEvent.click(notes);
    await expect(notes).toHaveFocus();
    if (painted) await expect(edge(notes)).toEqual(active);
    const checkPopup = async (trigger: HTMLElement) => {
      await userEvent.click(trigger);
      await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
      if (painted) await expect(edge(trigger)).toEqual(active);
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
    };
    await checkPopup(category);
    await checkPopup(ingredient);
    // Leave the comparison at rest after the popup returns focus.
    await userEvent.click(canvasElement);
  }
}`,...W.parameters?.docs?.source}}};const hr=["Playground","WithErrors","FieldSizes","FieldBorders"];export{W as FieldBorders,O as FieldSizes,A as Playground,q as WithErrors,hr as __namedExportsOrder,gr as default};
